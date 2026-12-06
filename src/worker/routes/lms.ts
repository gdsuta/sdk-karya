import { Hono } from 'hono';
import type { AppBindings } from '../types.ts';
import { generateId } from '../auth.ts';
import type { QuizQuestion } from '../../shared/types.ts';

export const lmsRoutes = new Hono<AppBindings>();

async function resolveStudentIdForUser(
  db: D1Database,
  userId: string,
  role: string,
  requestedStudentId?: string
): Promise<string | null> {
  if (role === 'student') {
    const row = await db.prepare('SELECT id FROM students WHERE user_id = ?').bind(userId).first<{ id: string }>();
    return row?.id || null;
  }
  if (role === 'parent') {
    if (requestedStudentId) {
      const link = await db
        .prepare('SELECT student_id FROM parent_students WHERE parent_user_id = ? AND student_id = ?')
        .bind(userId, requestedStudentId)
        .first<{ student_id: string }>();
      return link?.student_id || null;
    }
    const firstChild = await db
      .prepare('SELECT student_id FROM parent_students WHERE parent_user_id = ? LIMIT 1')
      .bind(userId)
      .first<{ student_id: string }>();
    return firstChild?.student_id || null;
  }
  return requestedStudentId || null;
}

lmsRoutes.use('*', async (c, next) => {
  if (!c.get('user')) {
    return c.json({ error: 'Silakan masuk terlebih dahulu untuk mengakses Portal Belajar.' }, 401);
  }
  await next();
});

lmsRoutes.get('/courses', async (c) => {
  const user = c.get('user')!;
  const classIdFilter = c.req.query('classId');
  const requestedStudentId = c.req.query('studentId');

  let studentId: string | null = null;
  let effectiveClassId = classIdFilter || '';

  if (user.role === 'student' || user.role === 'parent') {
    studentId = await resolveStudentIdForUser(c.env.DB, user.id, user.role, requestedStudentId);
    if (!studentId) {
      return c.json({ courses: [] });
    }
    const student = await c.env.DB.prepare('SELECT class_id FROM students WHERE id = ?')
      .bind(studentId)
      .first<{ class_id: string }>();
    effectiveClassId = student?.class_id || '';
  }

  let sql = `
    SELECT c.id, c.code, c.title, c.description, c.class_id, cl.name AS class_name,
           c.teacher_id, u.full_name AS teacher_name, c.category, c.cover_color,
           (SELECT COUNT(*) FROM lessons l WHERE l.course_id = c.id AND l.published = 1) AS lesson_count,
           (SELECT COUNT(*) FROM assignments a WHERE a.course_id = c.id) AS assignment_count
    FROM courses c
    JOIN classes cl ON cl.id = c.class_id
    JOIN users u ON u.id = c.teacher_id
  `;
  const params: string[] = [];
  if (effectiveClassId) {
    sql += ' WHERE c.class_id = ?';
    params.push(effectiveClassId);
  }
  sql += ' ORDER BY cl.grade_level DESC, c.code ASC';

  const stmt = c.env.DB.prepare(sql);
  const { results } = params.length ? await stmt.bind(...params).all() : await stmt.all();

  let completedMap: Record<string, number> = {};
  if (studentId) {
    const progressRes = await c.env.DB.prepare(
      `SELECT l.course_id, COUNT(*) AS cnt
       FROM lesson_progress lp
       JOIN lessons l ON l.id = lp.lesson_id
       WHERE lp.student_id = ? AND lp.status = 'completed'
       GROUP BY l.course_id`
    )
      .bind(studentId)
      .all<{ course_id: string; cnt: number }>();

    for (const row of progressRes.results || []) {
      completedMap[row.course_id] = Number(row.cnt);
    }
  }

  const courses = (results || []).map((r: Record<string, unknown>) => ({
    id: r.id,
    code: r.code,
    title: r.title,
    description: r.description,
    classId: r.class_id,
    className: r.class_name,
    teacherId: r.teacher_id,
    teacherName: r.teacher_name,
    category: r.category,
    coverColor: r.cover_color,
    lessonCount: Number(r.lesson_count || 0),
    completedLessons: studentId ? completedMap[String(r.id)] || 0 : undefined,
    assignmentCount: Number(r.assignment_count || 0),
  }));

  return c.json({ courses, studentId });
});

lmsRoutes.get('/courses/:courseId', async (c) => {
  const user = c.get('user')!;
  const courseId = c.req.param('courseId');
  const requestedStudentId = c.req.query('studentId');

  const courseRow = await c.env.DB.prepare(
    `SELECT c.id, c.code, c.title, c.description, c.class_id, cl.name AS class_name,
            c.teacher_id, u.full_name AS teacher_name, c.category, c.cover_color
     FROM courses c
     JOIN classes cl ON cl.id = c.class_id
     JOIN users u ON u.id = c.teacher_id
     WHERE c.id = ?`
  )
    .bind(courseId)
    .first<Record<string, unknown>>();

  if (!courseRow) {
    return c.json({ error: 'Mata pelajaran tidak ditemukan.' }, 404);
  }

  const studentId = await resolveStudentIdForUser(c.env.DB, user.id, user.role, requestedStudentId);

  const lessonsRes = await c.env.DB.prepare(
    `SELECT id, course_id, module_order, title, summary, content_markdown, duration_minutes, video_url, quiz_json, published
     FROM lessons WHERE course_id = ? ORDER BY module_order ASC, created_at ASC`
  )
    .bind(courseId)
    .all<Record<string, unknown>>();

  const progressMap: Record<string, { status: string; quizScore: number | null }> = {};
  if (studentId) {
    const lpRes = await c.env.DB.prepare(
      `SELECT lp.lesson_id, lp.status, lp.quiz_score
       FROM lesson_progress lp
       JOIN lessons l ON l.id = lp.lesson_id
       WHERE lp.student_id = ? AND l.course_id = ?`
    )
      .bind(studentId, courseId)
      .all<{ lesson_id: string; status: string; quiz_score: number | null }>();
    for (const p of lpRes.results || []) {
      progressMap[p.lesson_id] = { status: p.status, quizScore: p.quiz_score };
    }
  }

  const lessons = (lessonsRes.results || []).map((l) => {
    let quiz: QuizQuestion[] = [];
    try {
      quiz = JSON.parse(String(l.quiz_json || '[]'));
    } catch {
      quiz = [];
    }
    const prog = progressMap[String(l.id)];
    return {
      id: l.id,
      courseId: l.course_id,
      moduleOrder: Number(l.module_order),
      title: l.title,
      summary: l.summary,
      contentMarkdown: l.content_markdown,
      durationMinutes: Number(l.duration_minutes || 20),
      videoUrl: l.video_url || '',
      quiz,
      published: Boolean(l.published),
      progressStatus: (prog?.status || 'not_started') as 'not_started' | 'in_progress' | 'completed',
      quizScore: prog?.quizScore ?? null,
    };
  });

  const assignmentsRes = await c.env.DB.prepare(
    `SELECT id, course_id, title, instructions, due_date, max_score, assignment_type
     FROM assignments WHERE course_id = ? ORDER BY due_date ASC`
  )
    .bind(courseId)
    .all<Record<string, unknown>>();

  const subMap: Record<string, Record<string, unknown>> = {};
  if (studentId) {
    const subRes = await c.env.DB.prepare(
      `SELECT s.id, s.assignment_id, s.answer_text, s.attachment_url, s.status, s.score, s.feedback, s.submitted_at, s.graded_at
       FROM submissions s
       JOIN assignments a ON a.id = s.assignment_id
       WHERE s.student_id = ? AND a.course_id = ?`
    )
      .bind(studentId, courseId)
      .all<Record<string, unknown>>();
    for (const s of subRes.results || []) {
      subMap[String(s.assignment_id)] = s;
    }
  }

  const assignments = (assignmentsRes.results || []).map((a) => {
    const s = subMap[String(a.id)];
    return {
      id: a.id,
      courseId: a.course_id,
      title: a.title,
      instructions: a.instructions,
      dueDate: a.due_date,
      maxScore: Number(a.max_score || 100),
      assignmentType: a.assignment_type,
      submission: s
        ? {
            id: s.id,
            answerText: s.answer_text,
            attachmentUrl: s.attachment_url || '',
            status: s.status,
            score: s.score !== null && s.score !== undefined ? Number(s.score) : null,
            feedback: s.feedback || '',
            submittedAt: s.submitted_at,
            gradedAt: s.graded_at || null,
          }
        : null,
    };
  });

  return c.json({
    course: {
      id: courseRow.id,
      code: courseRow.code,
      title: courseRow.title,
      description: courseRow.description,
      classId: courseRow.class_id,
      className: courseRow.class_name,
      teacherId: courseRow.teacher_id,
      teacherName: courseRow.teacher_name,
      category: courseRow.category,
      coverColor: courseRow.cover_color,
    },
    lessons,
    assignments,
  });
});

lmsRoutes.post('/lessons/:lessonId/progress', async (c) => {
  const user = c.get('user')!;
  if (user.role !== 'student') {
    return c.json({ error: 'Hanya akun murid yang dapat menyimpan progres belajar.' }, 403);
  }
  const lessonId = c.req.param('lessonId');
  const studentId = await resolveStudentIdForUser(c.env.DB, user.id, 'student');
  if (!studentId) {
    return c.json({ error: 'Profil murid tidak ditemukan.' }, 404);
  }

  const body = await c.req.json<{ status?: 'in_progress' | 'completed'; answers?: number[] }>();
  const lesson = await c.env.DB.prepare('SELECT id, quiz_json FROM lessons WHERE id = ?')
    .bind(lessonId)
    .first<{ id: string; quiz_json: string }>();

  if (!lesson) {
    return c.json({ error: 'Modul tidak ditemukan.' }, 404);
  }

  let quizScore: number | null = null;
  let quizResults: { questionId: string; correct: boolean; explanation: string }[] = [];

  if (Array.isArray(body.answers)) {
    let quiz: QuizQuestion[] = [];
    try {
      quiz = JSON.parse(lesson.quiz_json || '[]');
    } catch {
      quiz = [];
    }
    if (quiz.length > 0) {
      let correctCount = 0;
      quizResults = quiz.map((q, idx) => {
        const isCorrect = body.answers![idx] === q.correctIndex;
        if (isCorrect) correctCount++;
        return { questionId: q.id, correct: isCorrect, explanation: q.explanation };
      });
      quizScore = Math.round((correctCount / quiz.length) * 100);
    }
  }

  const status = body.status || 'completed';
  const completedAt = status === 'completed' ? new Date().toISOString() : null;

  await c.env.DB.prepare(
    `INSERT INTO lesson_progress (student_id, lesson_id, status, quiz_score, completed_at, updated_at)
     VALUES (?, ?, ?, ?, ?, datetime('now'))
     ON CONFLICT(student_id, lesson_id) DO UPDATE SET
       status = excluded.status,
       quiz_score = COALESCE(excluded.quiz_score, lesson_progress.quiz_score),
       completed_at = COALESCE(excluded.completed_at, lesson_progress.completed_at),
       updated_at = datetime('now')`
  )
    .bind(studentId, lessonId, status, quizScore, completedAt)
    .run();

  return c.json({ ok: true, status, quizScore, quizResults });
});

lmsRoutes.post('/assignments/:assignmentId/submit', async (c) => {
  const user = c.get('user')!;
  if (user.role !== 'student') {
    return c.json({ error: 'Hanya akun murid yang dapat mengumpulkan tugas.' }, 403);
  }
  const assignmentId = c.req.param('assignmentId');
  const studentId = await resolveStudentIdForUser(c.env.DB, user.id, 'student');
  if (!studentId) {
    return c.json({ error: 'Profil murid tidak ditemukan.' }, 404);
  }

  const body = await c.req.json<{ answerText?: string; attachmentUrl?: string }>();
  const answerText = body.answerText?.trim() || '';
  if (!answerText) {
    return c.json({ error: 'Jawaban tugas tidak boleh kosong.' }, 400);
  }

  const id = generateId('sub');
  await c.env.DB.prepare(
    `INSERT INTO submissions (id, assignment_id, student_id, answer_text, attachment_url, status, submitted_at)
     VALUES (?, ?, ?, ?, ?, 'submitted', datetime('now'))
     ON CONFLICT(assignment_id, student_id) DO UPDATE SET
       answer_text = excluded.answer_text,
       attachment_url = excluded.attachment_url,
       status = 'submitted',
       submitted_at = datetime('now')`
  )
    .bind(id, assignmentId, studentId, answerText, body.attachmentUrl?.trim() || '')
    .run();

  return c.json({ ok: true, message: 'Tugas berhasil dikumpulkan dan menunggu penilaian guru.' }, 201);
});

// Teacher / Admin LMS authoring & grading endpoints
lmsRoutes.post('/courses', async (c) => {
  const user = c.get('user')!;
  if (!['admin', 'teacher'].includes(user.role)) {
    return c.json({ error: 'Akses khusus Guru dan Kepala Sekolah.' }, 403);
  }
  const body = await c.req.json<{
    code?: string;
    title?: string;
    description?: string;
    classId?: string;
    category?: string;
    coverColor?: string;
  }>();

  if (!body.code?.trim() || !body.title?.trim() || !body.classId?.trim()) {
    return c.json({ error: 'Kode, judul mata pelajaran, dan kelas wajib diisi.' }, 400);
  }

  const id = generateId('crs');
  await c.env.DB.prepare(
    `INSERT INTO courses (id, code, title, description, class_id, teacher_id, category, cover_color)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      id,
      body.code.trim().toUpperCase(),
      body.title.trim(),
      body.description?.trim() || '',
      body.classId.trim(),
      user.id,
      body.category?.trim() || 'Wajib',
      body.coverColor?.trim() || '#1e3a8a'
    )
    .run();

  return c.json({ ok: true, id }, 201);
});

lmsRoutes.post('/courses/:courseId/lessons', async (c) => {
  const user = c.get('user')!;
  if (!['admin', 'teacher'].includes(user.role)) {
    return c.json({ error: 'Akses khusus Guru dan Kepala Sekolah.' }, 403);
  }
  const courseId = c.req.param('courseId');
  const body = await c.req.json<{
    title?: string;
    summary?: string;
    contentMarkdown?: string;
    durationMinutes?: number;
    quiz?: QuizQuestion[];
  }>();

  if (!body.title?.trim() || !body.contentMarkdown?.trim()) {
    return c.json({ error: 'Judul dan isi materi pembelajaran wajib diisi.' }, 400);
  }

  const orderRow = await c.env.DB.prepare(
    'SELECT COALESCE(MAX(module_order), 0) AS max_order FROM lessons WHERE course_id = ?'
  )
    .bind(courseId)
    .first<{ max_order: number }>();

  const id = generateId('lsn');
  await c.env.DB.prepare(
    `INSERT INTO lessons (id, course_id, module_order, title, summary, content_markdown, duration_minutes, quiz_json, published)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`
  )
    .bind(
      id,
      courseId,
      Number(orderRow?.max_order || 0) + 1,
      body.title.trim(),
      body.summary?.trim() || body.title.trim(),
      body.contentMarkdown.trim(),
      Number(body.durationMinutes || 25),
      JSON.stringify(body.quiz || [])
    )
    .run();

  return c.json({ ok: true, id }, 201);
});

lmsRoutes.post('/courses/:courseId/assignments', async (c) => {
  const user = c.get('user')!;
  if (!['admin', 'teacher'].includes(user.role)) {
    return c.json({ error: 'Akses khusus Guru dan Kepala Sekolah.' }, 403);
  }
  const courseId = c.req.param('courseId');
  const body = await c.req.json<{
    title?: string;
    instructions?: string;
    dueDate?: string;
    maxScore?: number;
    assignmentType?: string;
  }>();

  if (!body.title?.trim() || !body.instructions?.trim() || !body.dueDate?.trim()) {
    return c.json({ error: 'Judul, petunjuk, dan tenggat waktu tugas wajib diisi.' }, 400);
  }

  const id = generateId('asg');
  await c.env.DB.prepare(
    `INSERT INTO assignments (id, course_id, title, instructions, due_date, max_score, assignment_type)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      id,
      courseId,
      body.title.trim(),
      body.instructions.trim(),
      body.dueDate.trim(),
      Number(body.maxScore || 100),
      body.assignmentType || 'Tugas'
    )
    .run();

  return c.json({ ok: true, id }, 201);
});

lmsRoutes.get('/submissions', async (c) => {
  const user = c.get('user')!;
  if (!['admin', 'teacher', 'staff'].includes(user.role)) {
    return c.json({ error: 'Akses khusus Guru dan Staf.' }, 403);
  }

  const { results } = await c.env.DB.prepare(
    `SELECT s.id, s.assignment_id, a.title AS assignment_title, a.max_score, a.assignment_type,
            c.title AS course_title, c.code AS course_code,
            st.id AS student_id, st.full_name AS student_name, cl.name AS class_name,
            s.answer_text, s.attachment_url, s.status, s.score, s.feedback, s.submitted_at, s.graded_at
     FROM submissions s
     JOIN assignments a ON a.id = s.assignment_id
     JOIN courses c ON c.id = a.course_id
     JOIN students st ON st.id = s.student_id
     JOIN classes cl ON cl.id = st.class_id
     ORDER BY CASE WHEN s.status = 'submitted' THEN 0 ELSE 1 END, s.submitted_at DESC`
  ).all<Record<string, unknown>>();

  const submissions = (results || []).map((r) => ({
    id: r.id,
    assignmentId: r.assignment_id,
    assignmentTitle: r.assignment_title,
    assignmentType: r.assignment_type,
    maxScore: Number(r.max_score || 100),
    courseTitle: r.course_title,
    courseCode: r.course_code,
    studentId: r.student_id,
    studentName: r.student_name,
    className: r.class_name,
    answerText: r.answer_text,
    attachmentUrl: r.attachment_url || '',
    status: r.status,
    score: r.score !== null && r.score !== undefined ? Number(r.score) : null,
    feedback: r.feedback || '',
    submittedAt: r.submitted_at,
    gradedAt: r.graded_at || null,
  }));

  return c.json({ submissions });
});

lmsRoutes.put('/submissions/:submissionId/grade', async (c) => {
  const user = c.get('user')!;
  if (!['admin', 'teacher'].includes(user.role)) {
    return c.json({ error: 'Hanya Guru atau Kepala Sekolah yang dapat memberi nilai.' }, 403);
  }
  const submissionId = c.req.param('submissionId');
  const body = await c.req.json<{ score?: number; feedback?: string; status?: 'graded' | 'revision' }>();

  const score = Number(body.score);
  if (!Number.isFinite(score) || score < 0 || score > 100) {
    return c.json({ error: 'Nilai harus berupa angka antara 0 sampai 100.' }, 400);
  }

  await c.env.DB.prepare(
    `UPDATE submissions
     SET score = ?, feedback = ?, status = ?, graded_at = datetime('now')
     WHERE id = ?`
  )
    .bind(score, body.feedback?.trim() || '', body.status || 'graded', submissionId)
    .run();

  return c.json({ ok: true, message: 'Penilaian tugas berhasil disimpan.' });
});
