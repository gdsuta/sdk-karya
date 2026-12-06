import { Hono } from 'hono';
import type { AppBindings } from '../types.ts';
import { generateId } from '../auth.ts';
import type { AcademicScoreItem } from '../../shared/types.ts';

export const portalRoutes = new Hono<AppBindings>();

portalRoutes.use('*', async (c, next) => {
  if (!c.get('user')) {
    return c.json({ error: 'Silakan masuk terlebih dahulu.' }, 401);
  }
  await next();
});

function parseJsonArray<T>(raw: unknown, fallback: T[] = []): T[] {
  try {
    const parsed = JSON.parse(String(raw || '[]'));
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

// Role-specific overview dashboard
portalRoutes.get('/overview', async (c) => {
  const user = c.get('user')!;

  if (['admin', 'teacher', 'staff'].includes(user.role)) {
    const [studentsCnt, coursesCnt, pendingSubs, openInquiries, pendingPpdb, unreadMsgs] = await Promise.all([
      c.env.DB.prepare('SELECT COUNT(*) AS c FROM students').first<{ c: number }>(),
      c.env.DB.prepare('SELECT COUNT(*) AS c FROM courses').first<{ c: number }>(),
      c.env.DB.prepare("SELECT COUNT(*) AS c FROM submissions WHERE status = 'submitted'").first<{ c: number }>(),
      c.env.DB.prepare("SELECT COUNT(*) AS c FROM contact_inquiries WHERE status = 'baru'").first<{ c: number }>(),
      c.env.DB.prepare("SELECT COUNT(*) AS c FROM ppdb_applications WHERE status IN ('menunggu','verifikasi')").first<{ c: number }>(),
      c.env.DB.prepare('SELECT COUNT(*) AS c FROM teacher_parent_messages WHERE recipient_user_id = ? AND is_read = 0')
        .bind(user.id)
        .first<{ c: number }>(),
    ]);

    return c.json({
      role: user.role,
      stats: {
        totalStudents: Number(studentsCnt?.c || 0),
        totalCourses: Number(coursesCnt?.c || 0),
        pendingSubmissions: Number(pendingSubs?.c || 0),
        openInquiries: Number(openInquiries?.c || 0),
        pendingPpdb: Number(pendingPpdb?.c || 0),
        unreadMessages: Number(unreadMsgs?.c || 0),
      },
    });
  }

  if (user.role === 'parent') {
    const childrenRes = await c.env.DB.prepare(
      `SELECT st.id, st.nis, st.nisn, st.full_name, st.class_id, cl.name AS class_name, cl.grade_level,
              st.gender, st.birth_date, st.extracurriculars,
              cl.homeroom_teacher_id, ht.full_name AS homeroom_teacher_name
       FROM parent_students ps
       JOIN students st ON st.id = ps.student_id
       JOIN classes cl ON cl.id = st.class_id
       LEFT JOIN users ht ON ht.id = cl.homeroom_teacher_id
       WHERE ps.parent_user_id = ?
       ORDER BY cl.grade_level DESC`
    )
      .bind(user.id)
      .all<Record<string, unknown>>();

    const children = [];
    for (const row of childrenRes.results || []) {
      const studentId = String(row.id);
      const [totalLessons, completedLessons, attSummary, reportRow, pendingAssignments] = await Promise.all([
        c.env.DB.prepare(
          `SELECT COUNT(*) AS c FROM lessons l JOIN courses c ON c.id = l.course_id WHERE c.class_id = ? AND l.published = 1`
        )
          .bind(row.class_id)
          .first<{ c: number }>(),
        c.env.DB.prepare(`SELECT COUNT(*) AS c FROM lesson_progress WHERE student_id = ? AND status = 'completed'`)
          .bind(studentId)
          .first<{ c: number }>(),
        c.env.DB.prepare(
          `SELECT status, COUNT(*) AS c FROM attendance WHERE student_id = ? GROUP BY status`
        )
          .bind(studentId)
          .all<{ status: string; c: number }>(),
        c.env.DB.prepare(
          `SELECT academic_scores_json, character_disiplin, character_jujur, character_terampil, character_mandiri
           FROM progress_reports WHERE student_id = ? AND published = 1 ORDER BY updated_at DESC LIMIT 1`
        )
          .bind(studentId)
          .first<Record<string, unknown>>(),
        c.env.DB.prepare(
          `SELECT COUNT(*) AS c FROM assignments a
           JOIN courses c ON c.id = a.course_id
           LEFT JOIN submissions s ON s.assignment_id = a.id AND s.student_id = ?
           WHERE c.class_id = ? AND s.id IS NULL`
        )
          .bind(studentId, row.class_id)
          .first<{ c: number }>(),
      ]);

      const scores = reportRow ? parseJsonArray<AcademicScoreItem>(reportRow.academic_scores_json) : [];
      const avgAcademic = scores.length
        ? Math.round(scores.reduce((acc, s) => acc + Number(s.score || 0), 0) / scores.length)
        : 0;
      const avgCharacter = reportRow
        ? Math.round(
            (Number(reportRow.character_disiplin) +
              Number(reportRow.character_jujur) +
              Number(reportRow.character_terampil) +
              Number(reportRow.character_mandiri)) /
              4
          )
        : 0;

      const attMap: Record<string, number> = { hadir: 0, izin: 0, sakit: 0, alpa: 0 };
      for (const a of attSummary.results || []) {
        attMap[a.status] = Number(a.c);
      }

      children.push({
        id: studentId,
        nis: row.nis,
        nisn: row.nisn,
        fullName: row.full_name,
        classId: row.class_id,
        className: row.class_name,
        gradeLevel: Number(row.grade_level),
        gender: row.gender,
        birthDate: row.birth_date || '',
        extracurriculars: parseJsonArray<string>(row.extracurriculars),
        homeroomTeacherId: row.homeroom_teacher_id || '',
        homeroomTeacherName: row.homeroom_teacher_name || 'Wali Kelas',
        metrics: {
          totalLessons: Number(totalLessons?.c || 0),
          completedLessons: Number(completedLessons?.c || 0),
          avgAcademic,
          avgCharacter,
          pendingAssignments: Number(pendingAssignments?.c || 0),
          recentAttendance: attMap,
        },
      });
    }

    const unreadMsgs = await c.env.DB.prepare(
      'SELECT COUNT(*) AS c FROM teacher_parent_messages WHERE recipient_user_id = ? AND is_read = 0'
    )
      .bind(user.id)
      .first<{ c: number }>();

    return c.json({
      role: 'parent',
      children,
      unreadMessages: Number(unreadMsgs?.c || 0),
    });
  }

  // Student overview
  const studentRow = await c.env.DB.prepare(
    `SELECT st.id, st.nis, st.nisn, st.full_name, st.class_id, cl.name AS class_name, cl.grade_level,
            st.gender, st.birth_date, st.extracurriculars, ht.full_name AS homeroom_teacher_name
     FROM students st
     JOIN classes cl ON cl.id = st.class_id
     LEFT JOIN users ht ON ht.id = cl.homeroom_teacher_id
     WHERE st.user_id = ?`
  )
    .bind(user.id)
    .first<Record<string, unknown>>();

  if (!studentRow) {
    return c.json({ role: 'student', student: null });
  }

  const studentId = String(studentRow.id);
  const [totalLessons, completedLessons, upcomingAssignments, recentSubmissions, reportRow] = await Promise.all([
    c.env.DB.prepare(
      `SELECT COUNT(*) AS c FROM lessons l JOIN courses c ON c.id = l.course_id WHERE c.class_id = ? AND l.published = 1`
    )
      .bind(studentRow.class_id)
      .first<{ c: number }>(),
    c.env.DB.prepare(`SELECT COUNT(*) AS c FROM lesson_progress WHERE student_id = ? AND status = 'completed'`)
      .bind(studentId)
      .first<{ c: number }>(),
    c.env.DB.prepare(
      `SELECT a.id, a.course_id, c.title AS course_title, a.title, a.due_date, a.assignment_type, s.status AS submission_status, s.score
       FROM assignments a
       JOIN courses c ON c.id = a.course_id
       LEFT JOIN submissions s ON s.assignment_id = a.id AND s.student_id = ?
       WHERE c.class_id = ?
       ORDER BY a.due_date ASC`
    )
      .bind(studentId, studentRow.class_id)
      .all<Record<string, unknown>>(),
    c.env.DB.prepare(
      `SELECT COUNT(*) AS c, AVG(score) AS avg_score FROM submissions WHERE student_id = ? AND status = 'graded'`
    )
      .bind(studentId)
      .first<{ c: number; avg_score: number | null }>(),
    c.env.DB.prepare(
      `SELECT character_disiplin, character_jujur, character_terampil, character_mandiri
       FROM progress_reports WHERE student_id = ? AND published = 1 ORDER BY updated_at DESC LIMIT 1`
    )
      .bind(studentId)
      .first<Record<string, unknown>>(),
  ]);

  return c.json({
    role: 'student',
    student: {
      id: studentId,
      nis: studentRow.nis,
      nisn: studentRow.nisn,
      fullName: studentRow.full_name,
      classId: studentRow.class_id,
      className: studentRow.class_name,
      gradeLevel: Number(studentRow.grade_level),
      extracurriculars: parseJsonArray<string>(studentRow.extracurriculars),
      homeroomTeacherName: studentRow.homeroom_teacher_name || 'Wali Kelas',
    },
    metrics: {
      totalLessons: Number(totalLessons?.c || 0),
      completedLessons: Number(completedLessons?.c || 0),
      gradedAssignments: Number(recentSubmissions?.c || 0),
      avgScore: recentSubmissions?.avg_score ? Math.round(Number(recentSubmissions.avg_score)) : 0,
      character: reportRow
        ? {
            disiplin: Number(reportRow.character_disiplin),
            jujur: Number(reportRow.character_jujur),
            terampil: Number(reportRow.character_terampil),
            mandiri: Number(reportRow.character_mandiri),
          }
        : { disiplin: 90, jujur: 90, terampil: 90, mandiri: 90 },
    },
    assignments: (upcomingAssignments.results || []).map((a) => ({
      id: a.id,
      courseId: a.course_id,
      courseTitle: a.course_title,
      title: a.title,
      dueDate: a.due_date,
      assignmentType: a.assignment_type,
      submissionStatus: a.submission_status || 'belum',
      score: a.score !== null && a.score !== undefined ? Number(a.score) : null,
    })),
  });
});

// Classes & students roster (Teacher/Admin/Staff)
portalRoutes.get('/classes', async (c) => {
  const user = c.get('user')!;
  if (!['admin', 'teacher', 'staff'].includes(user.role)) {
    return c.json({ error: 'Akses khusus Guru dan Staf.' }, 403);
  }

  const classesRes = await c.env.DB.prepare(
    `SELECT cl.id, cl.name, cl.grade_level, cl.academic_year, cl.homeroom_teacher_id, u.full_name AS homeroom_teacher_name
     FROM classes cl
     LEFT JOIN users u ON u.id = cl.homeroom_teacher_id
     ORDER BY cl.grade_level ASC`
  ).all<Record<string, unknown>>();

  const studentsRes = await c.env.DB.prepare(
    `SELECT st.id, st.nis, st.nisn, st.full_name, st.class_id, cl.name AS class_name, cl.grade_level,
            st.gender, st.birth_date, st.extracurriculars,
            (SELECT p.full_name FROM parent_students ps JOIN users p ON p.id = ps.parent_user_id WHERE ps.student_id = st.id LIMIT 1) AS parent_name,
            (SELECT p.id FROM parent_students ps JOIN users p ON p.id = ps.parent_user_id WHERE ps.student_id = st.id LIMIT 1) AS parent_user_id
     FROM students st
     JOIN classes cl ON cl.id = st.class_id
     ORDER BY cl.grade_level ASC, st.full_name ASC`
  ).all<Record<string, unknown>>();

  return c.json({
    classes: (classesRes.results || []).map((cl) => ({
      id: cl.id,
      name: cl.name,
      gradeLevel: Number(cl.grade_level),
      academicYear: cl.academic_year,
      homeroomTeacherId: cl.homeroom_teacher_id,
      homeroomTeacherName: cl.homeroom_teacher_name || '',
    })),
    students: (studentsRes.results || []).map((st) => ({
      id: st.id,
      nis: st.nis,
      nisn: st.nisn,
      fullName: st.full_name,
      classId: st.class_id,
      className: st.class_name,
      gradeLevel: Number(st.grade_level),
      gender: st.gender,
      birthDate: st.birth_date || '',
      extracurriculars: parseJsonArray<string>(st.extracurriculars),
      parentName: st.parent_name || '-',
      parentUserId: st.parent_user_id || null,
    })),
  });
});

// Attendance
portalRoutes.get('/attendance', async (c) => {
  const user = c.get('user')!;
  const classId = c.req.query('classId');
  const date = c.req.query('date') || new Date().toISOString().slice(0, 10);
  const studentId = c.req.query('studentId');

  if (['admin', 'teacher', 'staff'].includes(user.role)) {
    let sql = `
      SELECT st.id AS student_id, st.nis, st.full_name AS student_name, st.class_id, cl.name AS class_name,
             a.status, a.note, a.attendance_date
      FROM students st
      JOIN classes cl ON cl.id = st.class_id
      LEFT JOIN attendance a ON a.student_id = st.id AND a.attendance_date = ?
    `;
    const params: string[] = [date];
    if (classId) {
      sql += ' WHERE st.class_id = ?';
      params.push(classId);
    }
    sql += ' ORDER BY cl.grade_level ASC, st.full_name ASC';

    const { results } = await c.env.DB.prepare(sql).bind(...params).all<Record<string, unknown>>();
    return c.json({
      date,
      records: (results || []).map((r) => ({
        studentId: r.student_id,
        nis: r.nis,
        studentName: r.student_name,
        classId: r.class_id,
        className: r.class_name,
        status: r.status || 'hadir',
        note: r.note || '',
        recorded: Boolean(r.attendance_date),
      })),
    });
  }

  // Parent or student viewing attendance history
  let targetStudentId = studentId || '';
  if (user.role === 'student') {
    const row = await c.env.DB.prepare('SELECT id FROM students WHERE user_id = ?').bind(user.id).first<{ id: string }>();
    targetStudentId = row?.id || '';
  } else if (user.role === 'parent') {
    const link = await c.env.DB.prepare(
      targetStudentId
        ? 'SELECT student_id FROM parent_students WHERE parent_user_id = ? AND student_id = ?'
        : 'SELECT student_id FROM parent_students WHERE parent_user_id = ? LIMIT 1'
    )
      .bind(...(targetStudentId ? [user.id, targetStudentId] : [user.id]))
      .first<{ student_id: string }>();
    targetStudentId = link?.student_id || '';
  }

  if (!targetStudentId) {
    return c.json({ records: [] });
  }

  const { results } = await c.env.DB.prepare(
    `SELECT attendance_date, status, note FROM attendance WHERE student_id = ? ORDER BY attendance_date DESC LIMIT 30`
  )
    .bind(targetStudentId)
    .all<Record<string, unknown>>();

  return c.json({
    studentId: targetStudentId,
    records: (results || []).map((r) => ({
      date: r.attendance_date,
      status: r.status,
      note: r.note || '',
    })),
  });
});

portalRoutes.post('/attendance', async (c) => {
  const user = c.get('user')!;
  if (!['admin', 'teacher', 'staff'].includes(user.role)) {
    return c.json({ error: 'Akses khusus Guru dan Staf.' }, 403);
  }
  const body = await c.req.json<{
    date?: string;
    records?: { studentId: string; status: 'hadir' | 'izin' | 'sakit' | 'alpa'; note?: string }[];
  }>();

  const date = body.date?.trim() || new Date().toISOString().slice(0, 10);
  const records = body.records || [];
  if (!records.length) {
    return c.json({ error: 'Data absensi kosong.' }, 400);
  }

  const stmts = records.map((rec) =>
    c.env.DB.prepare(
      `INSERT INTO attendance (id, student_id, attendance_date, status, note, recorded_by)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(student_id, attendance_date) DO UPDATE SET
         status = excluded.status,
         note = excluded.note,
         recorded_by = excluded.recorded_by`
    ).bind(generateId('att'), rec.studentId, date, rec.status, rec.note?.trim() || '', user.id)
  );

  await c.env.DB.batch(stmts);
  return c.json({ ok: true, message: `Absensi tanggal ${date} berhasil disimpan untuk ${records.length} murid.` });
});

// Progress Reports (Rapor Perkembangan Akademik & Karakter)
portalRoutes.get('/progress-reports', async (c) => {
  const user = c.get('user')!;
  const studentIdQuery = c.req.query('studentId');

  let sql = `
    SELECT pr.*, st.full_name AS student_name, st.nis, st.nisn, cl.name AS class_name,
           ht.full_name AS homeroom_teacher_name
    FROM progress_reports pr
    JOIN students st ON st.id = pr.student_id
    JOIN classes cl ON cl.id = st.class_id
    LEFT JOIN users ht ON ht.id = cl.homeroom_teacher_id
  `;
  const params: string[] = [];

  if (user.role === 'parent') {
    sql += ` JOIN parent_students ps ON ps.student_id = pr.student_id AND ps.parent_user_id = ?
             WHERE pr.published = 1`;
    params.push(user.id);
    if (studentIdQuery) {
      sql += ' AND pr.student_id = ?';
      params.push(studentIdQuery);
    }
  } else if (user.role === 'student') {
    sql += ' WHERE st.user_id = ? AND pr.published = 1';
    params.push(user.id);
  } else {
    if (studentIdQuery) {
      sql += ' WHERE pr.student_id = ?';
      params.push(studentIdQuery);
    }
  }

  sql += ' ORDER BY pr.updated_at DESC';
  const stmt = c.env.DB.prepare(sql);
  const { results } = params.length ? await stmt.bind(...params).all() : await stmt.all();

  const reports = (results || []).map((r: Record<string, unknown>) => ({
    id: r.id,
    studentId: r.student_id,
    studentName: r.student_name,
    nis: r.nis,
    nisn: r.nisn,
    className: r.class_name,
    homeroomTeacherName: r.homeroom_teacher_name || 'Wali Kelas',
    semester: r.semester,
    academicScores: parseJsonArray<AcademicScoreItem>(r.academic_scores_json),
    characterDisiplin: Number(r.character_disiplin),
    characterJujur: Number(r.character_jujur),
    characterTerampil: Number(r.character_terampil),
    characterMandiri: Number(r.character_mandiri),
    characterNotes: r.character_notes || '',
    homeroomNotes: r.homeroom_notes || '',
    extracurricularNotes: r.extracurricular_notes || '',
    attendanceHadir: Number(r.attendance_hadir || 0),
    attendanceSakit: Number(r.attendance_sakit || 0),
    attendanceIzin: Number(r.attendance_izin || 0),
    attendanceAlpa: Number(r.attendance_alpa || 0),
    published: Boolean(r.published),
    updatedAt: r.updated_at,
  }));

  return c.json({ reports });
});

portalRoutes.put('/progress-reports/:studentId', async (c) => {
  const user = c.get('user')!;
  if (!['admin', 'teacher'].includes(user.role)) {
    return c.json({ error: 'Hanya Guru atau Kepala Sekolah yang dapat mengubah Rapor Perkembangan.' }, 403);
  }

  const studentId = c.req.param('studentId');
  const body = await c.req.json<{
    semester?: string;
    academicScores?: AcademicScoreItem[];
    characterDisiplin?: number;
    characterJujur?: number;
    characterTerampil?: number;
    characterMandiri?: number;
    characterNotes?: string;
    homeroomNotes?: string;
    extracurricularNotes?: string;
    attendanceHadir?: number;
    attendanceSakit?: number;
    attendanceIzin?: number;
    attendanceAlpa?: number;
    published?: boolean;
  }>();

  const semester = body.semester?.trim() || 'Semester Ganjil 2026/2027';
  const id = generateId('rpt');

  await c.env.DB.prepare(
    `INSERT INTO progress_reports (
       id, student_id, semester, academic_scores_json,
       character_disiplin, character_jujur, character_terampil, character_mandiri,
       character_notes, homeroom_notes, extracurricular_notes,
       attendance_hadir, attendance_sakit, attendance_izin, attendance_alpa,
       published, updated_by, updated_at
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
     ON CONFLICT(student_id, semester) DO UPDATE SET
       academic_scores_json = excluded.academic_scores_json,
       character_disiplin = excluded.character_disiplin,
       character_jujur = excluded.character_jujur,
       character_terampil = excluded.character_terampil,
       character_mandiri = excluded.character_mandiri,
       character_notes = excluded.character_notes,
       homeroom_notes = excluded.homeroom_notes,
       extracurricular_notes = excluded.extracurricular_notes,
       attendance_hadir = excluded.attendance_hadir,
       attendance_sakit = excluded.attendance_sakit,
       attendance_izin = excluded.attendance_izin,
       attendance_alpa = excluded.attendance_alpa,
       published = excluded.published,
       updated_by = excluded.updated_by,
       updated_at = datetime('now')`
  )
    .bind(
      id,
      studentId,
      semester,
      JSON.stringify(body.academicScores || []),
      Number(body.characterDisiplin ?? 90),
      Number(body.characterJujur ?? 90),
      Number(body.characterTerampil ?? 90),
      Number(body.characterMandiri ?? 90),
      body.characterNotes?.trim() || '',
      body.homeroomNotes?.trim() || '',
      body.extracurricularNotes?.trim() || '',
      Number(body.attendanceHadir ?? 0),
      Number(body.attendanceSakit ?? 0),
      Number(body.attendanceIzin ?? 0),
      Number(body.attendanceAlpa ?? 0),
      body.published === false ? 0 : 1,
      user.id
    )
    .run();

  return c.json({ ok: true, message: 'Rapor Perkembangan berhasil disimpan dan diperbarui.' });
});

// Teacher <-> Parent Messaging
portalRoutes.get('/messages', async (c) => {
  const user = c.get('user')!;
  const { results } = await c.env.DB.prepare(
    `SELECT m.id, m.student_id, st.full_name AS student_name,
            m.sender_user_id, su.full_name AS sender_name, su.role AS sender_role,
            m.recipient_user_id, ru.full_name AS recipient_name,
            m.subject, m.body, m.is_read, m.created_at
     FROM teacher_parent_messages m
     JOIN students st ON st.id = m.student_id
     JOIN users su ON su.id = m.sender_user_id
     JOIN users ru ON ru.id = m.recipient_user_id
     WHERE m.sender_user_id = ? OR m.recipient_user_id = ?
     ORDER BY m.created_at DESC`
  )
    .bind(user.id, user.id)
    .all<Record<string, unknown>>();

  return c.json({
    messages: (results || []).map((m) => ({
      id: m.id,
      studentId: m.student_id,
      studentName: m.student_name,
      senderUserId: m.sender_user_id,
      senderName: m.sender_name,
      senderRole: m.sender_role,
      recipientUserId: m.recipient_user_id,
      recipientName: m.recipient_name,
      subject: m.subject,
      body: m.body,
      isRead: Boolean(m.is_read),
      createdAt: m.created_at,
    })),
  });
});

portalRoutes.post('/messages', async (c) => {
  const user = c.get('user')!;
  const body = await c.req.json<{
    studentId?: string;
    recipientUserId?: string;
    subject?: string;
    body?: string;
  }>();

  if (!body.studentId || !body.recipientUserId || !body.subject?.trim() || !body.body?.trim()) {
    return c.json({ error: 'Murid, penerima, subjek, dan isi pesan wajib diisi.' }, 400);
  }

  const id = generateId('msg');
  await c.env.DB.prepare(
    `INSERT INTO teacher_parent_messages (id, student_id, sender_user_id, recipient_user_id, subject, body, is_read)
     VALUES (?, ?, ?, ?, ?, ?, 0)`
  )
    .bind(id, body.studentId, user.id, body.recipientUserId, body.subject.trim(), body.body.trim())
    .run();

  return c.json({ ok: true, id, message: 'Pesan berhasil dikirim.' }, 201);
});

portalRoutes.patch('/messages/:id/read', async (c) => {
  const user = c.get('user')!;
  const id = c.req.param('id');
  await c.env.DB.prepare(
    `UPDATE teacher_parent_messages SET is_read = 1 WHERE id = ? AND recipient_user_id = ?`
  )
    .bind(id, user.id)
    .run();
  return c.json({ ok: true });
});

// Staff & Teacher CMS: News, Contact Inquiries, PPDB Applications
portalRoutes.get('/cms/news', async (c) => {
  const user = c.get('user')!;
  if (!['admin', 'teacher', 'staff'].includes(user.role)) {
    return c.json({ error: 'Akses khusus Guru dan Staf.' }, 403);
  }
  const { results } = await c.env.DB.prepare(
    `SELECT id, slug, title, category, excerpt, content, image_url, author_name, published_at, is_published
     FROM news_posts ORDER BY published_at DESC`
  ).all<Record<string, unknown>>();

  return c.json({
    posts: (results || []).map((r) => ({
      id: r.id,
      slug: r.slug,
      title: r.title,
      category: r.category,
      excerpt: r.excerpt,
      content: r.content,
      imageUrl: r.image_url || '',
      authorName: r.author_name,
      publishedAt: r.published_at,
      isPublished: Boolean(r.is_published),
    })),
  });
});

portalRoutes.post('/cms/news', async (c) => {
  const user = c.get('user')!;
  if (!['admin', 'teacher', 'staff'].includes(user.role)) {
    return c.json({ error: 'Akses khusus Guru dan Staf.' }, 403);
  }
  const body = await c.req.json<{
    title?: string;
    category?: string;
    excerpt?: string;
    content?: string;
    imageUrl?: string;
  }>();

  if (!body.title?.trim() || !body.content?.trim()) {
    return c.json({ error: 'Judul dan isi berita wajib diisi.' }, 400);
  }

  const id = generateId('news');
  const slugBase = body.title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 50);
  const slug = `${slugBase}-${id.slice(-4)}`;
  const publishedAt = new Date().toISOString().slice(0, 10);

  await c.env.DB.prepare(
    `INSERT INTO news_posts (id, slug, title, category, excerpt, content, image_url, author_name, published_at, is_published)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`
  )
    .bind(
      id,
      slug,
      body.title.trim(),
      body.category?.trim() || 'Berita',
      body.excerpt?.trim() || body.content.trim().slice(0, 160),
      body.content.trim(),
      body.imageUrl?.trim() ||
        'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/Hn5UUWcIEhC90xSc/img20260511070718.jpg-Wz69lpLR27uqFHVN.jpeg',
      user.fullName,
      publishedAt
    )
    .run();

  return c.json({ ok: true, id, slug }, 201);
});

portalRoutes.delete('/cms/news/:id', async (c) => {
  const user = c.get('user')!;
  if (!['admin', 'teacher', 'staff'].includes(user.role)) {
    return c.json({ error: 'Akses khusus Guru dan Staf.' }, 403);
  }
  await c.env.DB.prepare('DELETE FROM news_posts WHERE id = ?').bind(c.req.param('id')).run();
  return c.json({ ok: true });
});

portalRoutes.get('/cms/inquiries', async (c) => {
  const user = c.get('user')!;
  if (!['admin', 'teacher', 'staff'].includes(user.role)) {
    return c.json({ error: 'Akses khusus Guru dan Staf.' }, 403);
  }
  const { results } = await c.env.DB.prepare(
    'SELECT * FROM contact_inquiries ORDER BY created_at DESC'
  ).all<Record<string, unknown>>();
  return c.json({ inquiries: results || [] });
});

portalRoutes.patch('/cms/inquiries/:id', async (c) => {
  const user = c.get('user')!;
  if (!['admin', 'teacher', 'staff'].includes(user.role)) {
    return c.json({ error: 'Akses khusus Guru dan Staf.' }, 403);
  }
  const { status } = await c.req.json<{ status: 'baru' | 'dibalas' | 'selesai' }>();
  await c.env.DB.prepare('UPDATE contact_inquiries SET status = ? WHERE id = ?')
    .bind(status, c.req.param('id'))
    .run();
  return c.json({ ok: true });
});

portalRoutes.get('/cms/ppdb', async (c) => {
  const user = c.get('user')!;
  if (!['admin', 'teacher', 'staff'].includes(user.role)) {
    return c.json({ error: 'Akses khusus Guru dan Staf.' }, 403);
  }
  const { results } = await c.env.DB.prepare(
    'SELECT * FROM ppdb_applications ORDER BY created_at DESC'
  ).all<Record<string, unknown>>();
  return c.json({ applications: results || [] });
});

portalRoutes.patch('/cms/ppdb/:id', async (c) => {
  const user = c.get('user')!;
  if (!['admin', 'teacher', 'staff'].includes(user.role)) {
    return c.json({ error: 'Akses khusus Guru dan Staf.' }, 403);
  }
  const { status } = await c.req.json<{ status: 'menunggu' | 'verifikasi' | 'diterima' | 'ditolak' }>();
  await c.env.DB.prepare('UPDATE ppdb_applications SET status = ? WHERE id = ?')
    .bind(status, c.req.param('id'))
    .run();
  return c.json({ ok: true });
});
