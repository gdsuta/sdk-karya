import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  FilePlus2,
  LayoutDashboard,
  Mail,
  Newspaper,
  Plus,
  Save,
  Send,
  Trash2,
  Users,
} from 'lucide-react';
import { PortalShell, type PortalTab } from '../../components/PortalShell';
import { ProgressReportCard } from '../../components/ProgressReportCard';
import { api } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import type {
  AcademicScoreItem,
  CourseItem,
  MessageItem,
  NewsPostItem,
  ProgressReportItem,
} from '../../../shared/types';

interface OverviewStats {
  totalStudents: number;
  totalCourses: number;
  pendingSubmissions: number;
  openInquiries: number;
  pendingPpdb: number;
  unreadMessages: number;
}

interface ClassRow {
  id: string;
  name: string;
  gradeLevel: number;
  academicYear: string;
  homeroomTeacherName: string;
}

interface StudentRow {
  id: string;
  nis: string;
  nisn: string;
  fullName: string;
  classId: string;
  className: string;
  gender: 'L' | 'P';
  parentName: string;
  parentUserId: string | null;
}

interface SubmissionRow {
  id: string;
  assignmentTitle: string;
  assignmentType: string;
  maxScore: number;
  courseTitle: string;
  courseCode: string;
  studentName: string;
  className: string;
  answerText: string;
  status: 'submitted' | 'graded' | 'revision';
  score: number | null;
  feedback: string;
  submittedAt: string;
}

interface AttendanceEntry {
  studentId: string;
  nis: string;
  studentName: string;
  className: string;
  status: 'hadir' | 'izin' | 'sakit' | 'alpa';
  note: string;
}

interface InquiryRow {
  id: string;
  full_name: string;
  email: string;
  whatsapp: string;
  message: string;
  status: 'baru' | 'dibalas' | 'selesai';
  created_at: string;
}

interface PpdbRow {
  id: string;
  student_name: string;
  birth_date: string;
  parent_name: string;
  parent_whatsapp: string;
  parent_email: string;
  track: string;
  previous_school: string;
  address: string;
  status: 'menunggu' | 'verifikasi' | 'diterima' | 'ditolak';
  created_at: string;
}

export function TeacherStaffPortal() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [initialLoading, setInitialLoading] = useState(true);
  const [stats, setStats] = useState<OverviewStats>({
    totalStudents: 0,
    totalCourses: 0,
    pendingSubmissions: 0,
    openInquiries: 0,
    pendingPpdb: 0,
    unreadMessages: 0,
  });

  const [classes, setClasses] = useState<ClassRow[]>([]);
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionRow[]>([]);
  const [reports, setReports] = useState<ProgressReportItem[]>([]);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [newsPosts, setNewsPosts] = useState<NewsPostItem[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [ppdbApps, setPpdbApps] = useState<PpdbRow[]>([]);

  const [toast, setToast] = useState('');
  const showToast = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(''), 3500);
  };

  // LMS authoring state
  const [newCourse, setNewCourse] = useState({
    code: '',
    title: '',
    description: '',
    classId: 'kelas-5a',
    category: 'Wajib',
    coverColor: '#183B6B',
  });
  const [lessonForm, setLessonForm] = useState({
    courseId: 'crs-mtk-5a',
    title: '',
    summary: '',
    contentMarkdown: '',
    durationMinutes: 25,
    quizQuestion: '',
    opt0: '',
    opt1: '',
    opt2: '',
    correctIndex: 0,
  });
  const [assignmentForm, setAssignmentForm] = useState({
    courseId: 'crs-mtk-5a',
    title: '',
    instructions: '',
    dueDate: '2026-12-20',
    assignmentType: 'Tugas',
  });

  // Grading draft map
  const [gradeDrafts, setGradeDrafts] = useState<Record<string, { score: string; feedback: string }>>(
    {}
  );

  // Attendance state
  const [attDate, setAttDate] = useState(new Date().toISOString().slice(0, 10));
  const [attClassId, setAttClassId] = useState('kelas-5a');
  const [attRecords, setAttRecords] = useState<AttendanceEntry[]>([]);

  // Report editor state
  const [editingStudentId, setEditingStudentId] = useState('std-1');
  const [reportDraft, setReportDraft] = useState<{
    semester: string;
    academicScores: AcademicScoreItem[];
    characterDisiplin: number;
    characterJujur: number;
    characterTerampil: number;
    characterMandiri: number;
    characterNotes: string;
    homeroomNotes: string;
    extracurricularNotes: string;
    attendanceHadir: number;
    attendanceSakit: number;
    attendanceIzin: number;
    attendanceAlpa: number;
    published: boolean;
  }>({
    semester: 'Semester Ganjil 2026/2027',
    academicScores: [],
    characterDisiplin: 90,
    characterJujur: 90,
    characterTerampil: 90,
    characterMandiri: 90,
    characterNotes: '',
    homeroomNotes: '',
    extracurricularNotes: '',
    attendanceHadir: 85,
    attendanceSakit: 1,
    attendanceIzin: 1,
    attendanceAlpa: 0,
    published: true,
  });
  const [showReportPreview, setShowReportPreview] = useState(false);

  // Message composer state
  const [msgForm, setMsgForm] = useState({ studentId: 'std-1', subject: '', body: '' });

  // CMS News state
  const [newsForm, setNewsForm] = useState({
    title: '',
    category: 'Berita',
    excerpt: '',
    content: '',
    imageUrl: '',
  });

  const loadAll = async () => {
    try {
      const [ov, cl, crs, subs, rpts, msgs, nws, inq, ppdb] = await Promise.all([
        api.get<{ stats: OverviewStats }>('/api/portal/overview'),
        api.get<{ classes: ClassRow[]; students: StudentRow[] }>('/api/portal/classes'),
        api.get<{ courses: CourseItem[] }>('/api/lms/courses'),
        api.get<{ submissions: SubmissionRow[] }>('/api/lms/submissions'),
        api.get<{ reports: ProgressReportItem[] }>('/api/portal/progress-reports'),
        api.get<{ messages: MessageItem[] }>('/api/portal/messages'),
        api.get<{ posts: NewsPostItem[] }>('/api/portal/cms/news'),
        api.get<{ inquiries: InquiryRow[] }>('/api/portal/cms/inquiries'),
        api.get<{ applications: PpdbRow[] }>('/api/portal/cms/ppdb'),
      ]);
      setStats(ov.stats);
      setClasses(cl.classes);
      setStudents(cl.students);
      setCourses(crs.courses);
      setSubmissions(subs.submissions);
      setReports(rpts.reports);
      setMessages(msgs.messages);
      setNewsPosts(nws.posts);
      setInquiries(inq.inquiries);
      setPpdbApps(ppdb.applications);

      const gMap: Record<string, { score: string; feedback: string }> = {};
      for (const s of subs.submissions) {
        gMap[s.id] = { score: s.score !== null ? String(s.score) : '90', feedback: s.feedback || '' };
      }
      setGradeDrafts(gMap);
    } finally {
      setInitialLoading(false);
    }
  };

  const loadAttendance = async (dateVal: string, classVal: string) => {
    const res = await api.get<{ records: AttendanceEntry[] }>(
      `/api/portal/attendance?date=${encodeURIComponent(dateVal)}&classId=${encodeURIComponent(classVal)}`
    );
    setAttRecords(res.records);
  };

  useEffect(() => {
    void loadAll();
  }, []);

  useEffect(() => {
    void loadAttendance(attDate, attClassId);
  }, [attDate, attClassId]);

  useEffect(() => {
    const existing = reports.find((r) => r.studentId === editingStudentId);
    if (existing) {
      setReportDraft({
        semester: existing.semester,
        academicScores: existing.academicScores,
        characterDisiplin: existing.characterDisiplin,
        characterJujur: existing.characterJujur,
        characterTerampil: existing.characterTerampil,
        characterMandiri: existing.characterMandiri,
        characterNotes: existing.characterNotes,
        homeroomNotes: existing.homeroomNotes,
        extracurricularNotes: existing.extracurricularNotes,
        attendanceHadir: existing.attendanceHadir,
        attendanceSakit: existing.attendanceSakit,
        attendanceIzin: existing.attendanceIzin,
        attendanceAlpa: existing.attendanceAlpa,
        published: existing.published,
      });
    } else {
      setReportDraft({
        semester: 'Semester Ganjil 2026/2027',
        academicScores: [
          {
            courseId: 'crs-mtk-5a',
            subject: 'Matematika',
            score: 88,
            predicate: 'A',
            competencyNote: 'Menunjukkan pemahaman baik pada operasi bilangan dan pecahan.',
          },
          {
            courseId: 'crs-inf-5a',
            subject: 'Informatika & Literasi Digital',
            score: 90,
            predicate: 'A',
            competencyNote: 'Aktif praktik di Lab Komputer dan bijak dalam etika digital.',
          },
        ],
        characterDisiplin: 90,
        characterJujur: 92,
        characterTerampil: 89,
        characterMandiri: 88,
        characterNotes: 'Menunjukkan perkembangan positif pada keempat pilar karakter SDK Karya.',
        homeroomNotes: 'Terus tingkatkan semangat belajar dan kolaborasi di kelas.',
        extracurricularNotes: 'Aktif mengikuti kegiatan ekstrakurikuler pilihan.',
        attendanceHadir: 85,
        attendanceSakit: 1,
        attendanceIzin: 0,
        attendanceAlpa: 0,
        published: true,
      });
    }
  }, [editingStudentId, reports]);

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/api/lms/courses', newCourse);
    setNewCourse({
      code: '',
      title: '',
      description: '',
      classId: 'kelas-5a',
      category: 'Wajib',
      coverColor: '#183B6B',
    });
    showToast('Mata pelajaran LMS berhasil ditambahkan!');
    await loadAll();
  };

  const handleCreateLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    const quiz = lessonForm.quizQuestion.trim()
      ? [
          {
            id: `q-${Date.now()}`,
            question: lessonForm.quizQuestion.trim(),
            options: [lessonForm.opt0, lessonForm.opt1, lessonForm.opt2].filter(Boolean),
            correctIndex: lessonForm.correctIndex,
            explanation: 'Jawaban benar sesuai pembahasan pada materi modul ini.',
          },
        ]
      : [];
    await api.post(`/api/lms/courses/${lessonForm.courseId}/lessons`, {
      title: lessonForm.title,
      summary: lessonForm.summary,
      contentMarkdown: lessonForm.contentMarkdown,
      durationMinutes: lessonForm.durationMinutes,
      quiz,
    });
    setLessonForm({
      ...lessonForm,
      title: '',
      summary: '',
      contentMarkdown: '',
      quizQuestion: '',
      opt0: '',
      opt1: '',
      opt2: '',
    });
    showToast('Modul materi belajar berhasil diterbitkan ke LMS!');
    await loadAll();
  };

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post(`/api/lms/courses/${assignmentForm.courseId}/assignments`, assignmentForm);
    setAssignmentForm({ ...assignmentForm, title: '', instructions: '' });
    showToast('Tugas baru berhasil dibagikan ke murid!');
    await loadAll();
  };

  const handleGradeSubmission = async (subId: string, status: 'graded' | 'revision' = 'graded') => {
    const draft = gradeDrafts[subId];
    if (!draft) return;
    await api.put(`/api/lms/submissions/${subId}/grade`, {
      score: Number(draft.score),
      feedback: draft.feedback,
      status,
    });
    showToast('Nilai tugas murid berhasil disimpan!');
    await loadAll();
  };

  const handleSaveAttendance = async () => {
    await api.post('/api/portal/attendance', {
      date: attDate,
      records: attRecords.map((r) => ({
        studentId: r.studentId,
        status: r.status,
        note: r.note,
      })),
    });
    showToast(`Absensi tanggal ${attDate} berhasil disimpan!`);
    await loadAttendance(attDate, attClassId);
  };

  const handleSaveReport = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.put(`/api/portal/progress-reports/${editingStudentId}`, reportDraft);
    showToast('Rapor Perkembangan berhasil disimpan & diperbarui untuk Orang Tua!');
    await loadAll();
  };

  const handleSendParentMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetStudent = students.find((s) => s.id === msgForm.studentId);
    if (!targetStudent?.parentUserId) {
      showToast('Murid ini belum memiliki akun Orang Tua terhubung.');
      return;
    }
    await api.post('/api/portal/messages', {
      studentId: targetStudent.id,
      recipientUserId: targetStudent.parentUserId,
      subject: msgForm.subject,
      body: msgForm.body,
    });
    setMsgForm({ ...msgForm, subject: '', body: '' });
    showToast(`Pesan terkirim ke ${targetStudent.parentName}!`);
    await loadAll();
  };

  const handleCreateNews = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/api/portal/cms/news', newsForm);
    setNewsForm({ title: '', category: 'Berita', excerpt: '', content: '', imageUrl: '' });
    showToast('Berita sekolah berhasil dipublikasikan ke website!');
    await loadAll();
  };

  const handleDeleteNews = async (id: string) => {
    await api.delete(`/api/portal/cms/news/${id}`);
    showToast('Berita telah dihapus.');
    await loadAll();
  };

  const tabs: PortalTab[] = [
    { id: 'dashboard', label: 'Dashboard Sekolah', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'lms', label: 'Kelola LMS & Materi', icon: <BookOpen className="w-4 h-4" /> },
    {
      id: 'grading',
      label: 'Penilaian Tugas',
      icon: <ClipboardCheck className="w-4 h-4" />,
      badge: stats.pendingSubmissions,
    },
    { id: 'attendance', label: 'Absensi Harian', icon: <CalendarCheck className="w-4 h-4" /> },
    { id: 'reports', label: 'Rapor Perkembangan', icon: <Award className="w-4 h-4" /> },
    {
      id: 'messages',
      label: 'Pesan Orang Tua',
      icon: <Mail className="w-4 h-4" />,
      badge: stats.unreadMessages,
    },
    {
      id: 'cms',
      label: 'Berita, PPDB & Humas',
      icon: <Newspaper className="w-4 h-4" />,
      badge: stats.pendingPpdb + stats.openInquiries,
    },
  ];

  const editingStudent = students.find((s) => s.id === editingStudentId);

  return (
    <PortalShell
      portalTitle="Portal Guru & Staf"
      portalSubtitle={`SDK Karya Singaraja · ${user?.fullName} (${user?.title})`}
      tabs={tabs}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
    >
      {toast && (
        <div className="mb-5 px-4 py-3 rounded-sm bg-success text-on-semantic text-sm font-medium border border-secondary flex items-center gap-2 no-print">
          <CheckCircle2 className="w-4 h-4" />
          {toast}
        </div>
      )}

      {/* TAB 1: DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="bg-primary text-on-primary p-6 sm:p-8 border border-hairline-dark">
            <div className="sdk-eyebrow-dark mb-1">
              Manajemen Akademik & Layanan Sekolah
            </div>
            <h2 className="font-serif-display text-2xl sm:text-3xl text-white mb-2">
              Selamat Datang, {user?.fullName}
            </h2>
            <p className="text-body-sm text-on-primary/75">
              Pantau aktivitas belajar LMS, penilaian tugas, absensi harian, rapor Kurikulum Merdeka, serta layanan PPDB dan Humas dalam satu dasbor.
            </p>
          </div>

          {initialLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-primary/15 border border-hairline">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className="bg-surface-card p-5 h-28 animate-pulse"
                >
                  <div className="h-3 w-32 bg-surface-muted mb-3" />
                  <div className="h-7 w-16 bg-surface-muted mb-2" />
                  <div className="h-3 w-24 bg-surface" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-primary/15 border border-hairline">
            <div className="bg-surface-card p-5">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-1">Murid Terdaftar (Kelas 4–6)</div>
              <div className="font-serif-display text-3xl text-ink">
                {stats.totalStudents}
              </div>
              <div className="text-xs text-ink-muted mt-1">{classes.length} Rombongan Belajar</div>
            </div>
            <div className="bg-surface-card p-5">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-1">Mata Pelajaran LMS Aktif</div>
              <div className="font-serif-display text-3xl text-secondary">
                {stats.totalCourses}
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('lms')}
                className="font-mono-meta text-[11px] uppercase tracking-[0.1em] font-semibold text-secondary hover:underline mt-1"
              >
                Tambah Materi →
              </button>
            </div>
            <div className="bg-surface-card p-5">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-1">Tugas Menunggu Nilai</div>
              <div className="font-serif-display text-3xl text-warning-ink">
                {stats.pendingSubmissions}
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('grading')}
                className="font-mono-meta text-[11px] uppercase tracking-[0.1em] font-semibold text-secondary hover:underline mt-1"
              >
                Buka Antrean →
              </button>
            </div>
            <div className="bg-surface-card p-5">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-1">Pendaftar PPDB Aktif</div>
              <div className="font-serif-display text-3xl text-secondary">
                {stats.pendingPpdb}
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('cms')}
                className="font-mono-meta text-[11px] uppercase tracking-[0.1em] font-semibold text-secondary hover:underline mt-1"
              >
                Tinjau PPDB →
              </button>
            </div>
            <div className="bg-surface-card p-5">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-1">Pertanyaan Kontak Baru</div>
              <div className="font-serif-display text-3xl text-ink">
                {stats.openInquiries}
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('cms')}
                className="font-mono-meta text-[11px] uppercase tracking-[0.1em] font-semibold text-secondary hover:underline mt-1"
              >
                Kelola Humas →
              </button>
            </div>
            <div className="bg-surface-card p-5">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-1">Pesan Orang Tua Baru</div>
              <div className="font-serif-display text-3xl text-secondary">
                {stats.unreadMessages}
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('messages')}
                className="font-mono-meta text-[11px] uppercase tracking-[0.1em] font-semibold text-secondary hover:underline mt-1"
              >
                Buka Pesan →
              </button>
            </div>
          </div>
          )}

          {/* Student Roster Overview */}
          <div className="bg-surface-card border border-hairline overflow-hidden">
            <div className="p-5 border-b border-hairline flex items-center justify-between">
              <h3 className="font-serif-display text-lg text-ink flex items-center gap-2">
                <Users className="w-5 h-5 text-secondary" /> Daftar Murid & Orang Tua Terhubung
              </h3>
            </div>

            {/* Mobile Roster Cards */}
            <div className="md:hidden divide-y divide-primary/15">
              {students.map((st) => (
                <div key={st.id} className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-semibold text-sm text-ink">{st.fullName}</div>
                      <div className="font-mono-meta text-[11px] text-ink-muted">
                        NIS {st.nis} · {st.className}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingStudentId(st.id);
                        setActiveTab('reports');
                      }}
                      className="min-h-[40px] px-3 rounded-sm border border-hairline font-mono-meta text-[11px] uppercase font-semibold text-secondary hover:bg-primary hover:text-on-primary shrink-0"
                    >
                      Edit Rapor →
                    </button>
                  </div>
                  <div className="text-xs text-ink-muted">Orang Tua: {st.parentName}</div>
                </div>
              ))}
            </div>

            {/* Desktop Roster Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-surface font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink-muted border-b border-hairline">
                  <tr>
                    <th className="px-5 py-3">NIS</th>
                    <th className="px-5 py-3">Nama Murid</th>
                    <th className="px-5 py-3">Kelas</th>
                    <th className="px-5 py-3">Orang Tua / Wali</th>
                    <th className="px-5 py-3 text-right">Aksi Cepat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/15">
                  {students.map((st) => (
                    <tr key={st.id} className="hover:bg-surface/60">
                      <td className="px-5 py-3 font-mono-meta text-xs text-ink-muted">{st.nis}</td>
                      <td className="px-5 py-3 font-semibold text-ink">{st.fullName}</td>
                      <td className="px-5 py-3 text-ink">{st.className}</td>
                      <td className="px-5 py-3 text-ink-muted">{st.parentName}</td>
                      <td className="px-5 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingStudentId(st.id);
                            setActiveTab('reports');
                          }}
                          className="font-mono-meta text-[11px] uppercase tracking-[0.1em] font-semibold text-secondary hover:underline"
                        >
                          Edit Rapor →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: LMS AUTHORING */}
      {activeTab === 'lms' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((c) => (
              <div key={c.id} className="bg-surface-card rounded-md border border-hairline p-5">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span
                    className="px-2 py-0.5 rounded-sm font-mono-meta font-bold text-white"
                    style={{ backgroundColor: c.coverColor }}
                  >
                    {c.code}
                  </span>
                  <span className="font-mono-meta text-[11px] text-ink-muted">{c.className}</span>
                </div>
                <h3 className="font-serif-display text-lg text-ink mb-1">{c.title}</h3>
                <p className="text-xs text-ink-muted mb-3 line-clamp-2">{c.description}</p>
                <div className="font-mono-meta text-[11px] font-semibold text-secondary">
                  {c.lessonCount} Modul · {c.assignmentCount} Tugas
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Add Lesson + Optional Quiz */}
            <form
              onSubmit={handleCreateLesson}
              className="bg-surface-card rounded-md border border-hairline p-6 space-y-4"
            >
              <h3 className="font-serif-display text-xl text-ink flex items-center gap-2">
                <FilePlus2 className="w-5 h-5 text-secondary" /> Tambah Modul Materi & Kuis LMS
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink-muted mb-1">
                    Mata Pelajaran
                  </label>
                  <select
                    value={lessonForm.courseId}
                    onChange={(e) => setLessonForm({ ...lessonForm, courseId: e.target.value })}
                    className="w-full px-3 py-2 rounded-sm border border-hairline text-sm bg-surface focus:outline-none focus:border-primary"
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.className} — {c.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink-muted mb-1">
                    Durasi (Menit)
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={120}
                    value={lessonForm.durationMinutes}
                    onChange={(e) =>
                      setLessonForm({ ...lessonForm, durationMinutes: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink-muted mb-1">
                  Judul Modul *
                </label>
                <input
                  required
                  type="text"
                  value={lessonForm.title}
                  onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })}
                  placeholder="Contoh: Mengenal Bilangan Desimal & Persen"
                  className="w-full px-3.5 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink-muted mb-1">
                  Isi Materi Pembelajaran *
                </label>
                <textarea
                  required
                  rows={4}
                  value={lessonForm.contentMarkdown}
                  onChange={(e) =>
                    setLessonForm({ ...lessonForm, contentMarkdown: e.target.value })
                  }
                  placeholder="Tuliskan penjelasan materi, contoh soal, dan refleksi karakter..."
                  className="w-full px-3.5 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div className="p-4 rounded-sm bg-surface border border-hairline space-y-2.5">
                <div className="font-mono-meta text-[11px] uppercase tracking-[0.1em] font-bold text-secondary">
                  Kuis Evaluasi Mandiri (Opsional)
                </div>
                <input
                  type="text"
                  value={lessonForm.quizQuestion}
                  onChange={(e) => setLessonForm({ ...lessonForm, quizQuestion: e.target.value })}
                  placeholder="Pertanyaan kuis (kosongkan jika tanpa kuis)"
                  className="w-full px-3 py-2 rounded-sm border border-hairline text-xs bg-surface-card focus:outline-none focus:border-primary"
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={lessonForm.opt0}
                    onChange={(e) => setLessonForm({ ...lessonForm, opt0: e.target.value })}
                    placeholder="Pilihan A"
                    className="px-2.5 py-1.5 rounded-sm border border-hairline text-xs bg-surface-card focus:outline-none focus:border-primary"
                  />
                  <input
                    type="text"
                    value={lessonForm.opt1}
                    onChange={(e) => setLessonForm({ ...lessonForm, opt1: e.target.value })}
                    placeholder="Pilihan B"
                    className="px-2.5 py-1.5 rounded-sm border border-hairline text-xs bg-surface-card focus:outline-none focus:border-primary"
                  />
                  <input
                    type="text"
                    value={lessonForm.opt2}
                    onChange={(e) => setLessonForm({ ...lessonForm, opt2: e.target.value })}
                    placeholder="Pilihan C"
                    className="px-2.5 py-1.5 rounded-sm border border-hairline text-xs bg-surface-card focus:outline-none focus:border-primary"
                  />
                </div>
                <select
                  value={lessonForm.correctIndex}
                  onChange={(e) =>
                    setLessonForm({ ...lessonForm, correctIndex: Number(e.target.value) })
                  }
                  className="px-2.5 py-1.5 rounded-sm border border-hairline text-xs bg-surface-card focus:outline-none focus:border-primary"
                >
                  <option value={0}>Jawaban Benar: Pilihan A</option>
                  <option value={1}>Jawaban Benar: Pilihan B</option>
                  <option value={2}>Jawaban Benar: Pilihan C</option>
                </select>
              </div>

              <button
                type="submit"
                className="sdk-btn-accent min-h-[44px] py-2.5"
              >
                <Plus className="w-4 h-4" /> Terbitkan Modul ke LMS
              </button>
            </form>

            {/* Right Column: Add Assignment & Create Course */}
            <div className="space-y-6">
              <form
                onSubmit={handleCreateAssignment}
                className="bg-surface-card rounded-md border border-hairline p-6 space-y-3"
              >
                <h3 className="font-serif-display text-xl text-ink">Buat Tugas / Proyek</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
                    value={assignmentForm.courseId}
                    onChange={(e) =>
                      setAssignmentForm({ ...assignmentForm, courseId: e.target.value })
                    }
                    className="px-3 py-2 rounded-sm border border-hairline text-sm bg-surface focus:outline-none focus:border-primary"
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.className} — {c.title}
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    type="date"
                    value={assignmentForm.dueDate}
                    onChange={(e) =>
                      setAssignmentForm({ ...assignmentForm, dueDate: e.target.value })
                    }
                    className="px-3 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <input
                  required
                  type="text"
                  value={assignmentForm.title}
                  onChange={(e) => setAssignmentForm({ ...assignmentForm, title: e.target.value })}
                  placeholder="Judul tugas / proyek"
                  className="w-full px-3.5 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                />
                <textarea
                  required
                  rows={2}
                  value={assignmentForm.instructions}
                  onChange={(e) =>
                    setAssignmentForm({ ...assignmentForm, instructions: e.target.value })
                  }
                  placeholder="Instruksi pengerjaan tugas..."
                  className="w-full px-3.5 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="sdk-btn-primary min-h-[44px] py-2.5"
                >
                  Bagikan Tugas
                </button>
              </form>

              <form
                onSubmit={handleCreateCourse}
                className="bg-surface-card rounded-md border border-hairline p-6 space-y-3"
              >
                <h3 className="font-serif-display text-xl text-ink">
                  Tambah Mata Pelajaran Baru
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    type="text"
                    value={newCourse.code}
                    onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value })}
                    placeholder="Kode (cth: BALI-5A)"
                    className="px-3 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                  />
                  <select
                    value={newCourse.classId}
                    onChange={(e) => setNewCourse({ ...newCourse, classId: e.target.value })}
                    className="px-3 py-2 rounded-sm border border-hairline text-sm bg-surface focus:outline-none focus:border-primary"
                  >
                    {classes.map((cl) => (
                      <option key={cl.id} value={cl.id}>
                        {cl.name}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  required
                  type="text"
                  value={newCourse.title}
                  onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                  placeholder="Nama Mata Pelajaran (cth: Bahasa & Budaya Bali)"
                  className="w-full px-3.5 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                />
                <input
                  type="text"
                  value={newCourse.description}
                  onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                  placeholder="Deskripsi singkat mata pelajaran"
                  className="w-full px-3.5 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                />
                <div className="flex items-center gap-2 pt-1">
                  <span className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    Warna Harmoni:
                  </span>
                  {['#0F213D', '#183B6B', '#15523D', '#7D5106', '#9E233F'].map((swatch) => (
                    <button
                      key={swatch}
                      type="button"
                      onClick={() => setNewCourse({ ...newCourse, coverColor: swatch })}
                      aria-label={`Pilih warna ${swatch}`}
                      className={`w-6 h-6 rounded-sm border-2 transition-transform ${
                        newCourse.coverColor === swatch
                          ? 'border-accent scale-110'
                          : 'border-transparent opacity-80 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: swatch }}
                    />
                  ))}
                </div>
                <button
                  type="submit"
                  className="sdk-btn-academic min-h-[44px] py-2.5"
                >
                  Buat Mata Pelajaran
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: GRADING QUEUE */}
      {activeTab === 'grading' && (
        <div className="space-y-4">
          <h2 className="font-serif-display text-2xl text-ink">
            Antrean Penilaian Tugas Murid
          </h2>
          {submissions.map((sub) => {
            const draft = gradeDrafts[sub.id] || { score: '90', feedback: '' };
            return (
              <div
                key={sub.id}
                className="bg-surface-card rounded-md border border-hairline p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="font-mono-meta text-[11px] font-semibold text-secondary">
                      {sub.courseCode} · {sub.courseTitle} · {sub.className}
                    </div>
                    <h3 className="font-bold text-base text-ink">
                      {sub.studentName} — {sub.assignmentTitle}
                    </h3>
                    <div className="text-xs text-ink-muted">Dikumpulkan: {sub.submittedAt}</div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-sm font-mono-meta text-xs font-bold ${
                      sub.status === 'graded'
                        ? 'bg-success-soft text-success-ink'
                        : sub.status === 'revision'
                        ? 'bg-warning-soft text-warning-ink'
                        : 'bg-info-soft text-info-ink'
                    }`}
                  >
                    {sub.status === 'graded'
                      ? `Dinilai (${sub.score})`
                      : sub.status === 'revision'
                      ? 'Perlu Revisi'
                      : 'Menunggu Nilai'}
                  </span>
                </div>

                <div className="p-4 rounded-sm bg-surface border border-hairline text-sm text-ink/85">
                  {sub.answerText}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                  <div className="sm:col-span-2">
                    <label className="block font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink-muted mb-1">
                      Nilai (0-100)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={draft.score}
                      onChange={(e) =>
                        setGradeDrafts((prev) => ({
                          ...prev,
                          [sub.id]: { ...draft, score: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-sm border border-hairline bg-surface text-sm font-bold focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="sm:col-span-7">
                    <label className="block font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink-muted mb-1">
                      Catatan & Apresiasi Guru
                    </label>
                    <input
                      type="text"
                      value={draft.feedback}
                      onChange={(e) =>
                        setGradeDrafts((prev) => ({
                          ...prev,
                          [sub.id]: { ...draft, feedback: e.target.value },
                        }))
                      }
                      placeholder="Berikan umpan balik positif..."
                      className="w-full px-3 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="sm:col-span-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => void handleGradeSubmission(sub.id, 'graded')}
                      className="flex-1 min-h-[40px] py-2 rounded-sm bg-accent text-on-accent font-mono-meta uppercase text-xs font-semibold hover:bg-accent-hover transition-colors"
                    >
                      Simpan Nilai
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleGradeSubmission(sub.id, 'revision')}
                      className="min-h-[40px] px-3 py-2 rounded-sm border border-accent/50 bg-warning-soft text-warning-ink font-mono-meta uppercase text-xs font-semibold hover:bg-accent/20 transition-colors"
                    >
                      Revisi
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 4: DAILY ATTENDANCE */}
      {activeTab === 'attendance' && (
        <div className="bg-surface-card rounded-md border border-hairline overflow-hidden">
          <div className="p-6 border-b border-hairline flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-serif-display text-2xl text-ink">Absensi Harian Murid</h2>
              <p className="text-xs text-ink-muted">
                Data kehadiran langsung tampil di Portal Orang Tua secara real-time.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={attClassId}
                onChange={(e) => setAttClassId(e.target.value)}
                className="px-3 py-2 rounded-sm border border-hairline text-sm bg-surface focus:outline-none focus:border-primary"
              >
                {classes.map((cl) => (
                  <option key={cl.id} value={cl.id}>
                    {cl.name}
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={attDate}
                onChange={(e) => setAttDate(e.target.value)}
                className="px-3 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
              />
              <button
                type="button"
                onClick={() => void handleSaveAttendance()}
                className="sdk-btn-accent min-h-[42px] py-2 px-5"
              >
                <Save className="w-4 h-4" /> Simpan Absensi
              </button>
            </div>
          </div>

          {/* Mobile Attendance Cards */}
          <div className="md:hidden divide-y divide-primary/15">
            {attRecords.map((rec, idx) => (
              <div key={rec.studentId} className="p-4 space-y-3">
                <div>
                  <div className="font-semibold text-sm text-ink">{rec.studentName}</div>
                  <div className="font-mono-meta text-[11px] text-ink-muted">NIS {rec.nis}</div>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['hadir', 'izin', 'sakit', 'alpa'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() =>
                        setAttRecords((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, status: st } : item))
                        )
                      }
                      className={`min-h-[40px] rounded-sm font-mono-meta text-[11px] font-semibold uppercase border ${
                        rec.status === st
                          ? st === 'hadir'
                            ? 'bg-success text-on-semantic border-success'
                            : st === 'sakit'
                            ? 'bg-accent text-on-accent border-accent'
                            : st === 'izin'
                            ? 'bg-primary text-on-primary border-primary'
                            : 'bg-danger text-on-semantic border-danger'
                          : 'bg-surface-card text-ink-muted border-hairline'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={rec.note}
                  onChange={(e) =>
                    setAttRecords((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, note: e.target.value } : item))
                    )
                  }
                  placeholder="Catatan kehadiran (opsional)..."
                  className="w-full px-3 py-2 rounded-sm border border-hairline bg-surface text-base sm:text-xs"
                />
              </div>
            ))}
          </div>

          {/* Desktop Attendance Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-surface font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink-muted border-b border-hairline">
                <tr>
                  <th className="px-5 py-3">NIS</th>
                  <th className="px-5 py-3">Nama Murid</th>
                  <th className="px-5 py-3">Status Kehadiran</th>
                  <th className="px-5 py-3">Catatan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary/15">
                {attRecords.map((rec, idx) => (
                  <tr key={rec.studentId} className="hover:bg-surface/60">
                    <td className="px-5 py-3 font-mono-meta text-xs text-ink-muted">{rec.nis}</td>
                    <td className="px-5 py-3 font-semibold text-ink">{rec.studentName}</td>
                    <td className="px-5 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        {(['hadir', 'izin', 'sakit', 'alpa'] as const).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() =>
                              setAttRecords((prev) =>
                                prev.map((item, i) =>
                                  i === idx ? { ...item, status: st } : item
                                )
                              )
                            }
                            className={`px-3 py-1 rounded-sm font-mono-meta text-[11px] font-semibold uppercase border transition-colors ${
                              rec.status === st
                                ? st === 'hadir'
                                  ? 'bg-success text-on-semantic border-success'
                                  : st === 'sakit'
                                  ? 'bg-accent text-on-accent border-accent'
                                  : st === 'izin'
                                  ? 'bg-primary text-on-primary border-primary'
                                  : 'bg-danger text-on-semantic border-danger'
                                : 'bg-surface-card text-ink-muted border-hairline hover:bg-surface'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <input
                        type="text"
                        value={rec.note}
                        onChange={(e) =>
                          setAttRecords((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, note: e.target.value } : item
                            )
                          )
                        }
                        placeholder="Catatan opsional..."
                        className="w-full px-3 py-1.5 rounded-sm border border-hairline bg-surface text-xs focus:outline-none focus:border-primary"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: PROGRESS REPORT EDITOR */}
      {activeTab === 'reports' && (
        <div className="space-y-6">
          <div className="bg-surface-card rounded-md border border-hairline p-6 flex flex-wrap items-center justify-between gap-4 no-print">
            <div>
              <h2 className="font-serif-display text-2xl text-ink">
                Editor Rapor Perkembangan & Karakter
              </h2>
              <p className="text-xs text-ink-muted">
                Pilih murid untuk memperbarui nilai Kurikulum Merdeka dan 4 Pilar Karakter (Disiplin, Jujur, Terampil, Mandiri).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={editingStudentId}
                onChange={(e) => setEditingStudentId(e.target.value)}
                className="px-3.5 py-2 rounded-sm border border-hairline text-sm font-semibold bg-surface focus:outline-none focus:border-primary"
              >
                {students.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.fullName} ({st.className})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setShowReportPreview((p) => !p)}
                className="sdk-btn-primary py-2 px-4 text-[11px]"
              >
                {showReportPreview ? 'Kembali ke Form Editor' : 'Pratinjau Cetak Rapor'}
              </button>
            </div>
          </div>

          {showReportPreview && editingStudent ? (
            <ProgressReportCard
              report={{
                id: 'preview',
                studentId: editingStudent.id,
                studentName: editingStudent.fullName,
                nis: editingStudent.nis,
                nisn: editingStudent.nisn,
                className: editingStudent.className,
                homeroomTeacherName: user?.fullName || 'Wali Kelas',
                updatedAt: new Date().toISOString(),
                ...reportDraft,
              }}
            />
          ) : (
            <form
              onSubmit={handleSaveReport}
              className="bg-surface-card rounded-md border border-hairline p-6 space-y-6"
            >
              {/* Academic Scores rows */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-serif-display text-lg text-ink">
                    Nilai Mata Pelajaran & Capaian Kompetensi
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setReportDraft((prev) => ({
                        ...prev,
                        academicScores: [
                          ...prev.academicScores,
                          {
                            courseId: `crs-${Date.now()}`,
                            subject: 'Mata Pelajaran Baru',
                            score: 88,
                            predicate: 'A',
                            competencyNote: 'Capaian kompetensi berkembang sangat baik.',
                          },
                        ],
                      }))
                    }
                    className="font-mono-meta text-[11px] uppercase tracking-[0.1em] font-semibold text-secondary hover:underline inline-flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah Mapel
                  </button>
                </div>

                <div className="space-y-3">
                  {reportDraft.academicScores.map((row, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 md:grid-cols-12 gap-2.5 p-3.5 rounded-sm bg-surface border border-hairline"
                    >
                      <input
                        type="text"
                        value={row.subject}
                        onChange={(e) =>
                          setReportDraft((prev) => ({
                            ...prev,
                            academicScores: prev.academicScores.map((s, i) =>
                              i === idx ? { ...s, subject: e.target.value } : s
                            ),
                          }))
                        }
                        className="md:col-span-3 px-3 py-2 rounded-sm border border-hairline text-sm bg-surface-card font-semibold focus:outline-none focus:border-primary"
                      />
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={row.score}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          const predicate: 'A' | 'B' | 'C' | 'D' =
                            val >= 88 ? 'A' : val >= 78 ? 'B' : val >= 68 ? 'C' : 'D';
                          setReportDraft((prev) => ({
                            ...prev,
                            academicScores: prev.academicScores.map((s, i) =>
                              i === idx ? { ...s, score: val, predicate } : s
                            ),
                          }));
                        }}
                        className="md:col-span-2 px-3 py-2 rounded-sm border border-hairline text-sm bg-surface-card font-mono-meta font-bold text-center text-secondary focus:outline-none focus:border-primary"
                      />
                      <textarea
                        rows={2}
                        value={row.competencyNote}
                        onChange={(e) =>
                          setReportDraft((prev) => ({
                            ...prev,
                            academicScores: prev.academicScores.map((s, i) =>
                              i === idx ? { ...s, competencyNote: e.target.value } : s
                            ),
                          }))
                        }
                        className="md:col-span-7 px-3 py-2 rounded-sm border border-hairline text-base sm:text-sm bg-surface-card focus:outline-none focus:border-primary"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* 4 Character Pillars */}
              <div>
                <h3 className="font-serif-display text-lg text-ink mb-3">
                  Skor Empat Pilar Karakter (0–100)
                </h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { key: 'characterDisiplin', label: 'Disiplin' },
                    { key: 'characterJujur', label: 'Jujur' },
                    { key: 'characterTerampil', label: 'Terampil' },
                    { key: 'characterMandiri', label: 'Mandiri' },
                  ].map((p) => (
                    <div key={p.key} className="p-4 rounded-sm bg-surface border border-hairline">
                      <label className="block font-mono-meta text-xs font-bold text-ink mb-1">
                        {p.label}:{' '}
                        <span className="text-secondary">
                          {reportDraft[p.key as keyof typeof reportDraft] as number}
                        </span>
                      </label>
                      <input
                        type="range"
                        min={60}
                        max={100}
                        value={reportDraft[p.key as keyof typeof reportDraft] as number}
                        onChange={(e) =>
                          setReportDraft((prev) => ({
                            ...prev,
                            [p.key]: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-secondary"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Narrative Notes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink-muted mb-1">
                    Deskripsi Perkembangan Karakter
                  </label>
                  <textarea
                    rows={3}
                    value={reportDraft.characterNotes}
                    onChange={(e) =>
                      setReportDraft({ ...reportDraft, characterNotes: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink-muted mb-1">
                    Catatan & Motivasi Wali Kelas
                  </label>
                  <textarea
                    rows={3}
                    value={reportDraft.homeroomNotes}
                    onChange={(e) =>
                      setReportDraft({ ...reportDraft, homeroomNotes: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-hairline">
                <label className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={reportDraft.published}
                    onChange={(e) =>
                      setReportDraft({ ...reportDraft, published: e.target.checked })
                    }
                  />
                  Terbitkan ke Portal Orang Tua & Murid
                </label>
                <button
                  type="submit"
                  className="sdk-btn-accent min-h-[44px]"
                >
                  <Save className="w-4 h-4" /> Simpan Rapor Perkembangan
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* TAB 6: MESSAGES WITH PARENTS */}
      {activeTab === 'messages' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSendParentMessage}
            className="lg:col-span-5 bg-surface-card rounded-md border border-hairline p-6 space-y-3 self-start"
          >
            <h3 className="font-serif-display text-xl text-ink">
              Kirim Pemberitahuan ke Orang Tua
            </h3>
            <div>
              <label className="block font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink-muted mb-1">
                Pilih Murid (Terhubung ke Orang Tua)
              </label>
              <select
                value={msgForm.studentId}
                onChange={(e) => setMsgForm({ ...msgForm, studentId: e.target.value })}
                className="w-full px-3 py-2 rounded-sm border border-hairline text-sm bg-surface focus:outline-none focus:border-primary"
              >
                {students
                  .filter((s) => s.parentUserId)
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.fullName} ({s.className}) — {s.parentName}
                    </option>
                  ))}
              </select>
            </div>
            <input
              required
              type="text"
              value={msgForm.subject}
              onChange={(e) => setMsgForm({ ...msgForm, subject: e.target.value })}
              placeholder="Subjek pesan..."
              className="w-full px-3.5 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
            />
            <textarea
              required
              rows={4}
              value={msgForm.body}
              onChange={(e) => setMsgForm({ ...msgForm, body: e.target.value })}
              placeholder="Tuliskan laporan atau apresiasi perkembangan anak..."
              className="w-full px-3.5 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="w-full sdk-btn-accent min-h-[44px] py-2.5"
            >
              <Send className="w-4 h-4" /> Kirim Pesan ke Orang Tua
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            <h3 className="font-serif-display text-xl text-ink">Kotak Pesan</h3>
            {messages.map((m) => (
              <div key={m.id} className="bg-surface-card rounded-md border border-hairline p-5">
                <div className="flex justify-between font-mono-meta text-[11px] text-secondary font-semibold mb-1">
                  <span>
                    {m.senderName} → {m.recipientName} ({m.studentName})
                  </span>
                  <span className="text-ink-muted font-normal">{m.createdAt}</span>
                </div>
                <div className="font-bold text-sm text-ink mb-1">{m.subject}</div>
                <p className="text-sm text-ink/85">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 7: CMS NEWS, PPDB & CONTACT INQUIRIES */}
      {activeTab === 'cms' && (
        <div className="space-y-8">
          {/* News Publisher */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleCreateNews}
              className="lg:col-span-5 bg-surface-card rounded-md border border-hairline p-6 space-y-3 self-start"
            >
              <h3 className="font-serif-display text-xl text-ink">
                Publikasikan Berita / Pengumuman
              </h3>
              <input
                required
                type="text"
                value={newsForm.title}
                onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                placeholder="Judul berita atau pengumuman..."
                className="w-full px-3.5 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
              />
              <select
                value={newsForm.category}
                onChange={(e) => setNewsForm({ ...newsForm, category: e.target.value })}
                className="w-full px-3.5 py-2 rounded-sm border border-hairline text-sm bg-surface focus:outline-none focus:border-primary"
              >
                <option value="Berita">Berita</option>
                <option value="Prestasi">Prestasi</option>
                <option value="Kegiatan">Kegiatan</option>
                <option value="Pengumuman">Pengumuman</option>
              </select>
              <input
                type="text"
                value={newsForm.excerpt}
                onChange={(e) => setNewsForm({ ...newsForm, excerpt: e.target.value })}
                placeholder="Ringkasan singkat (opsional)"
                className="w-full px-3.5 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
              />
              <textarea
                required
                rows={4}
                value={newsForm.content}
                onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                placeholder="Isi berita lengkap..."
                className="w-full px-3.5 py-2 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="w-full sdk-btn-accent min-h-[44px] py-2.5"
              >
                Terbitkan ke Website Utama
              </button>
            </form>

            <div className="lg:col-span-7 bg-surface-card rounded-md border border-hairline p-6">
              <h3 className="font-serif-display text-xl text-ink mb-4">
                Daftar Berita Aktif ({newsPosts.length})
              </h3>
              <div className="space-y-3">
                {newsPosts.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 rounded-sm border border-hairline bg-surface flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="font-mono-meta text-[11px] font-semibold text-secondary">
                        {p.category} · {p.publishedAt}
                      </div>
                      <div className="font-bold text-sm text-ink">{p.title}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteNews(p.id)}
                      className="p-2 rounded-sm text-danger hover:bg-danger-soft shrink-0 transition-colors"
                      title="Hapus berita"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PPDB Applications */}
          <div className="bg-surface-card border border-hairline overflow-hidden">
            <div className="p-5 border-b border-hairline">
              <h3 className="font-serif-display text-xl text-ink">
                Data Pendaftar PPDB Online ({ppdbApps.length})
              </h3>
            </div>

            {/* Mobile PPDB Cards */}
            <div className="md:hidden divide-y divide-primary/15">
              {ppdbApps.map((app) => (
                <div key={app.id} className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-semibold text-sm text-ink">{app.student_name}</div>
                      <div className="text-xs text-ink-muted">
                        Lahir: {app.birth_date} · Jalur {app.track}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-ink-muted">
                    Orang Tua: <strong className="text-ink">{app.parent_name}</strong> ({app.parent_whatsapp})
                  </div>
                  <select
                    value={app.status}
                    onChange={async (e) => {
                      await api.patch(`/api/portal/cms/ppdb/${app.id}`, {
                        status: e.target.value,
                      });
                      showToast('Status PPDB diperbarui.');
                      await loadAll();
                    }}
                    className="w-full px-3 py-2 rounded-sm border border-hairline text-base sm:text-xs font-semibold bg-surface"
                  >
                    <option value="menunggu">Menunggu</option>
                    <option value="verifikasi">Verifikasi</option>
                    <option value="diterima">Diterima</option>
                    <option value="ditolak">Ditolak</option>
                  </select>
                </div>
              ))}
            </div>

            {/* Desktop PPDB Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-surface font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink-muted border-b border-hairline">
                  <tr>
                    <th className="px-5 py-3">Calon Murid</th>
                    <th className="px-5 py-3">Jalur & Asal TK</th>
                    <th className="px-5 py-3">Orang Tua & WA</th>
                    <th className="px-5 py-3">Status Verifikasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/15">
                  {ppdbApps.map((app) => (
                    <tr key={app.id} className="hover:bg-surface/60">
                      <td className="px-5 py-3">
                        <div className="font-bold text-ink">{app.student_name}</div>
                        <div className="text-xs text-ink-muted">Lahir: {app.birth_date}</div>
                      </td>
                      <td className="px-5 py-3">
                        <div className="font-mono-meta text-xs font-semibold text-secondary">{app.track}</div>
                        <div className="text-xs text-ink-muted">{app.previous_school || '-'}</div>
                      </td>
                      <td className="px-5 py-3">
                        <div className="text-ink">{app.parent_name}</div>
                        <div className="text-xs text-ink-muted">{app.parent_whatsapp}</div>
                      </td>
                      <td className="px-5 py-3">
                        <select
                          value={app.status}
                          onChange={async (e) => {
                            await api.patch(`/api/portal/cms/ppdb/${app.id}`, {
                              status: e.target.value,
                            });
                            showToast('Status PPDB diperbarui.');
                            await loadAll();
                          }}
                          className="px-3 py-1.5 rounded-sm border border-hairline text-xs font-semibold bg-surface focus:outline-none focus:border-primary"
                        >
                          <option value="menunggu">Menunggu</option>
                          <option value="verifikasi">Verifikasi</option>
                          <option value="diterima">Diterima</option>
                          <option value="ditolak">Ditolak</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Contact Inquiries */}
          <div className="bg-surface-card rounded-md border border-hairline p-6">
            <h3 className="font-serif-display text-xl text-ink mb-4">
              Pesan Formulir Kontak & Humas ({inquiries.length})
            </h3>
            <div className="space-y-3">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="p-4 rounded-sm border border-hairline bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="font-bold text-sm text-ink">
                      {inq.full_name}{' '}
                      <span className="font-normal text-xs text-ink-muted">
                        · {inq.whatsapp} · {inq.email}
                      </span>
                    </div>
                    <p className="text-sm text-ink/85 mt-1">{inq.message}</p>
                  </div>
                  <select
                    value={inq.status}
                    onChange={async (e) => {
                      await api.patch(`/api/portal/cms/inquiries/${inq.id}`, {
                        status: e.target.value,
                      });
                      showToast('Status layanan diperbarui.');
                      await loadAll();
                    }}
                    className="px-3 py-1.5 rounded-sm border border-hairline text-xs font-semibold bg-surface-card shrink-0 focus:outline-none focus:border-primary"
                  >
                    <option value="baru">Baru</option>
                    <option value="dibalas">Dibalas</option>
                    <option value="selesai">Selesai</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
