import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileCheck2,
  LayoutDashboard,
  PlayCircle,
  Send,
  Sparkles,
} from 'lucide-react';
import { PortalShell, type PortalTab } from '../../components/PortalShell';
import { ProgressReportCard } from '../../components/ProgressReportCard';
import { api } from '../../lib/api';
import type {
  AssignmentItem,
  CourseItem,
  LessonItem,
  ProgressReportItem,
} from '../../../shared/types';

interface StudentOverview {
  student: {
    id: string;
    nis: string;
    nisn: string;
    fullName: string;
    className: string;
    extracurriculars: string[];
    homeroomTeacherName: string;
  } | null;
  metrics: {
    totalLessons: number;
    completedLessons: number;
    gradedAssignments: number;
    avgScore: number;
    character: { disiplin: number; jujur: number; terampil: number; mandiri: number };
  };
  assignments: {
    id: string;
    courseId: string;
    courseTitle: string;
    title: string;
    dueDate: string;
    assignmentType: string;
    submissionStatus: string;
    score: number | null;
  }[];
}

export function StudentLmsPortal() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [overview, setOverview] = useState<StudentOverview | null>(null);
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [reports, setReports] = useState<ProgressReportItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Course room state
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [courseDetail, setCourseDetail] = useState<{
    course: CourseItem;
    lessons: LessonItem[];
    assignments: AssignmentItem[];
  } | null>(null);
  const [courseSubTab, setCourseSubTab] = useState<'lessons' | 'assignments'>('lessons');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  // Interactive Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizFeedback, setQuizFeedback] = useState<{
    score: number | null;
    results: { questionId: string; correct: boolean; explanation: string }[];
  } | null>(null);
  const [savingProgress, setSavingProgress] = useState(false);

  // Assignment submission state
  const [answerDrafts, setAnswerDrafts] = useState<Record<string, string>>({});
  const [submittingAsgId, setSubmittingAsgId] = useState<string | null>(null);
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const loadBaseData = async () => {
    setLoading(true);
    try {
      const [ov, crs, rpt] = await Promise.all([
        api.get<StudentOverview>('/api/portal/overview'),
        api.get<{ courses: CourseItem[] }>('/api/lms/courses'),
        api.get<{ reports: ProgressReportItem[] }>('/api/portal/progress-reports'),
      ]);
      setOverview(ov);
      setCourses(crs.courses);
      setReports(rpt.reports);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadBaseData();
  }, []);

  const openCourse = async (courseId: string, initialTab: 'lessons' | 'assignments' = 'lessons') => {
    setSelectedCourseId(courseId);
    setCourseSubTab(initialTab);
    setQuizAnswers({});
    setQuizFeedback(null);
    const data = await api.get<{
      course: CourseItem;
      lessons: LessonItem[];
      assignments: AssignmentItem[];
    }>(`/api/lms/courses/${courseId}`);
    setCourseDetail(data);
    setActiveLessonId(data.lessons[0]?.id || null);

    const drafts: Record<string, string> = {};
    for (const a of data.assignments) {
      drafts[a.id] = a.submission?.answerText || '';
    }
    setAnswerDrafts(drafts);
  };

  const activeLesson = courseDetail?.lessons.find((l) => l.id === activeLessonId) || null;

  const handleCompleteLesson = async (withQuiz: boolean) => {
    if (!activeLesson || !selectedCourseId) return;
    setSavingProgress(true);
    try {
      const answersArray =
        withQuiz && activeLesson.quiz.length > 0
          ? activeLesson.quiz.map((_, i) => quizAnswers[i] ?? -1)
          : undefined;

      const res = await api.post<{
        quizScore: number | null;
        quizResults: { questionId: string; correct: boolean; explanation: string }[];
      }>(`/api/lms/lessons/${activeLesson.id}/progress`, {
        status: 'completed',
        answers: answersArray,
      });

      if (withQuiz) {
        setQuizFeedback({ score: res.quizScore, results: res.quizResults });
      }
      showToast(
        res.quizScore !== null
          ? `Modul selesai! Skor Kuis Evaluasi: ${res.quizScore}/100`
          : 'Modul ditandai selesai!'
      );
      await openCourse(selectedCourseId, 'lessons');
      setActiveLessonId(activeLesson.id);
      void loadBaseData();
    } finally {
      setSavingProgress(false);
    }
  };

  const handleSubmitAssignment = async (assignmentId: string) => {
    if (!selectedCourseId) return;
    const answerText = answerDrafts[assignmentId]?.trim() || '';
    if (!answerText) return;
    setSubmittingAsgId(assignmentId);
    try {
      await api.post(`/api/lms/assignments/${assignmentId}/submit`, { answerText });
      showToast('Tugas berhasil dikumpulkan!');
      await openCourse(selectedCourseId, 'assignments');
      void loadBaseData();
    } finally {
      setSubmittingAsgId(null);
    }
  };

  const tabs: PortalTab[] = [
    { id: 'dashboard', label: 'Beranda Belajar', icon: <LayoutDashboard className="w-4 h-4" /> },
    {
      id: 'courses',
      label: 'Mata Pelajaran (LMS)',
      icon: <BookOpen className="w-4 h-4" />,
      badge: courses.length,
    },
    { id: 'report', label: 'Rapor Perkembangan', icon: <Award className="w-4 h-4" /> },
  ];

  const completionPct =
    overview && overview.metrics.totalLessons > 0
      ? Math.round((overview.metrics.completedLessons / overview.metrics.totalLessons) * 100)
      : 0;

  return (
    <PortalShell
      portalTitle="Learning Portal & LMS"
      portalSubtitle={
        overview?.student
          ? `${overview.student.fullName} · ${overview.student.className} · Wali Kelas: ${overview.student.homeroomTeacherName}`
          : 'Ruang Belajar Digital SDK Karya Singaraja'
      }
      tabs={tabs}
      activeTab={activeTab}
      onSelectTab={(t) => {
        setActiveTab(t);
        if (t !== 'courses') {
          setSelectedCourseId(null);
          setCourseDetail(null);
        }
      }}
    >
      {toast && (
        <div className="mb-5 px-4 py-3 rounded-sm bg-success text-on-semantic text-sm font-medium border border-secondary flex items-center gap-2 no-print">
          <CheckCircle2 className="w-4 h-4" />
          {toast}
        </div>
      )}

      {loading && !overview ? (
        <div className="space-y-4">
          <div className="h-32 rounded-md bg-surface-muted animate-pulse" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="h-44 rounded-md bg-surface-muted animate-pulse" />
            <div className="h-44 rounded-md bg-surface-muted animate-pulse" />
            <div className="h-44 rounded-md bg-surface-muted animate-pulse" />
          </div>
        </div>
      ) : null}

      {/* TAB 1: DASHBOARD */}
      {activeTab === 'dashboard' && overview?.student && (
        <div className="space-y-6">
          {/* Welcome Banner */}
          <div className="bg-primary text-on-primary border border-hairline-dark p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 sdk-eyebrow-dark mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Semangat Belajar SDK TETRALOGI
              </span>
              <h2 className="font-serif-display text-2xl sm:text-3xl text-white mb-2">
                Halo, {overview.student.fullName}!
              </h2>
              <p className="text-sm text-on-primary/75 max-w-xl">
                {overview.student.className} · NIS {overview.student.nis} · Terus melangkah dengan nilai Disiplin, Jujur, Terampil, dan Mandiri.
              </p>
            </div>
            <div className="border border-hairline-dark p-4 min-w-[230px]">
              <div className="flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.12em] text-on-primary/80 mb-2">
                <span>Progres Modul LMS</span>
                <span className="font-bold text-accent">{completionPct}%</span>
              </div>
              <div className="w-full h-2 bg-white/15 overflow-hidden mb-2">
                <div
                  className="h-full bg-accent transition-all duration-slow"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
              <div className="font-mono-meta text-[10px] text-on-primary/70">
                {overview.metrics.completedLessons} dari {overview.metrics.totalLessons} modul selesai
              </div>
            </div>
          </div>

          {/* Character Pillars + Stats (4 Tetradic Wheel Spokes) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-primary/15 border border-hairline">
            {[
              { idx: '01', label: 'Disiplin', val: overview.metrics.character.disiplin, bar: 'bg-primary' },
              { idx: '02', label: 'Jujur', val: overview.metrics.character.jujur, bar: 'bg-secondary' },
              { idx: '03', label: 'Terampil', val: overview.metrics.character.terampil, bar: 'bg-accent' },
              { idx: '04', label: 'Mandiri', val: overview.metrics.character.mandiri, bar: 'bg-danger' },
            ].map((p) => (
              <div key={p.label} className="bg-surface-card p-5">
                <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-1">
                  Pilar {p.idx}
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="font-serif-display text-xl text-ink">
                    {p.label}
                  </span>
                  <span className="font-mono-meta text-base font-bold text-secondary">{p.val}</span>
                </div>
                <div className="mt-2.5 h-1.5 bg-primary/10 overflow-hidden">
                  <div className={`h-full ${p.bar} transition-all duration-slow`} style={{ width: `${p.val}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Courses Quick Grid & Upcoming Assignments */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-surface-card rounded-md border border-hairline p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif-display text-lg text-ink">Mata Pelajaran Aktif</h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('courses')}
                  className="font-mono-meta text-[11px] uppercase tracking-[0.1em] font-semibold text-secondary hover:underline"
                >
                  Lihat Semua →
                </button>
              </div>
              <div className="space-y-3">
                {courses.map((c) => {
                  const pct =
                    c.lessonCount > 0
                      ? Math.round(((c.completedLessons || 0) / c.lessonCount) * 100)
                      : 0;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setActiveTab('courses');
                        void openCourse(c.id);
                      }}
                      className="w-full text-left p-4 rounded-sm border border-hairline bg-surface-card hover:border-primary hover:bg-surface transition-all flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span
                            className="px-2 py-0.5 rounded-sm text-[10px] font-mono-meta font-bold text-white shrink-0"
                            style={{ backgroundColor: c.coverColor }}
                          >
                            {c.code}
                          </span>
                          <span className="text-sm font-bold text-ink leading-snug">
                            {c.title}
                          </span>
                        </div>
                        <div className="text-xs text-ink-muted">
                          {c.teacherName} · {c.completedLessons || 0}/{c.lessonCount} modul ·{' '}
                          {c.assignmentCount} tugas
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-mono-meta text-sm font-bold text-secondary">{pct}%</div>
                        <div className="font-mono-meta text-[10px] uppercase text-ink-muted">Buka →</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface-card rounded-md border border-hairline p-6">
              <h3 className="font-serif-display text-lg text-ink mb-4">
                Daftar Tugas & Proyek
              </h3>
              <div className="space-y-3">
                {overview.assignments.map((a) => (
                  <div
                    key={a.id}
                    className="p-4 rounded-sm bg-surface border border-hairline flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="font-mono-meta text-[11px] font-semibold text-secondary mb-0.5">
                        {a.courseTitle}
                      </div>
                      <div className="text-sm font-bold text-ink mb-1">{a.title}</div>
                      <div className="text-xs text-ink-muted inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Tenggat: {a.dueDate}
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      {a.submissionStatus === 'graded' ? (
                        <span className="inline-block px-2.5 py-1 rounded-sm bg-success-soft text-success-ink font-mono-meta text-xs font-bold">
                          Nilai {a.score}
                        </span>
                      ) : a.submissionStatus === 'submitted' ? (
                        <span className="inline-block px-2.5 py-1 rounded-sm bg-info-soft text-info-ink font-mono-meta text-xs font-semibold">
                          Dikumpulkan
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab('courses');
                            void openCourse(a.courseId, 'assignments');
                          }}
                          className="min-h-[40px] px-4 py-2 rounded-sm bg-accent text-on-accent font-mono-meta text-xs uppercase font-semibold hover:bg-accent-hover"
                        >
                          Kerjakan
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: COURSES & INTERACTIVE LMS ROOM */}
      {activeTab === 'courses' && !selectedCourseId && (
        <div>
          <h2 className="font-serif-display text-2xl text-ink mb-2">
            Katalog Mata Pelajaran & Modul Belajar
          </h2>
          <p className="text-sm text-ink-muted mb-6">
            Pilih mata pelajaran untuk membaca materi, mengerjakan kuis evaluasi otomatis, dan mengumpulkan tugas.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((c) => {
              const pct =
                c.lessonCount > 0
                  ? Math.round(((c.completedLessons || 0) / c.lessonCount) * 100)
                  : 0;
              return (
                <div
                  key={c.id}
                  className="bg-surface-card rounded-md overflow-hidden border border-hairline hover:border-primary transition-colors flex flex-col"
                >
                  <div className="p-5 text-white" style={{ backgroundColor: c.coverColor }}>
                    <div className="flex items-center justify-between text-xs opacity-90 mb-2">
                      <span className="font-mono font-bold">{c.code}</span>
                      <span className="px-2 py-0.5 rounded-sm bg-white/20">{c.category}</span>
                    </div>
                    <h3 className="font-serif-display text-xl leading-snug">{c.title}</h3>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs text-ink-muted leading-relaxed mb-4 flex-1">
                      {c.description}
                    </p>
                    <div className="text-xs text-ink-muted mb-3">Pengajar: {c.teacherName}</div>
                    <div className="mb-4">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-ink-muted">
                          {c.completedLessons || 0}/{c.lessonCount} Modul Selesai
                        </span>
                        <span className="font-mono-meta font-bold text-secondary">{pct}%</span>
                      </div>
                      <div className="h-2 bg-primary/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-secondary rounded-full transition-all duration-slow"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void openCourse(c.id)}
                      className="w-full sdk-btn-primary py-2.5"
                    >
                      <PlayCircle className="w-4 h-4" /> Masuk Kelas
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* COURSE ROOM DETAIL */}
      {activeTab === 'courses' && selectedCourseId && courseDetail && (
        <div className="space-y-6">
          <button
            type="button"
            onClick={() => {
              setSelectedCourseId(null);
              setCourseDetail(null);
            }}
            className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.1em] font-semibold text-secondary hover:underline"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Mata Pelajaran
          </button>

          <div
            className="rounded-md p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-hairline-dark"
            style={{ backgroundColor: courseDetail.course.coverColor }}
          >
            <div>
              <div className="font-mono-meta text-xs uppercase tracking-widest opacity-85 mb-1">
                {courseDetail.course.code} · {courseDetail.course.className}
              </div>
              <h2 className="font-serif-display text-2xl sm:text-3xl mb-1">
                {courseDetail.course.title}
              </h2>
              <p className="text-xs text-white/80">Pengajar: {courseDetail.course.teacherName}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCourseSubTab('lessons')}
                className={`min-h-[40px] px-4 py-2 rounded-sm font-mono-meta text-xs uppercase font-semibold ${
                  courseSubTab === 'lessons'
                    ? 'bg-accent text-on-accent'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                Materi & Kuis ({courseDetail.lessons.length})
              </button>
              <button
                type="button"
                onClick={() => setCourseSubTab('assignments')}
                className={`min-h-[40px] px-4 py-2 rounded-sm font-mono-meta text-xs uppercase font-semibold ${
                  courseSubTab === 'assignments'
                    ? 'bg-accent text-on-accent'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                Tugas & Proyek ({courseDetail.assignments.length})
              </button>
            </div>
          </div>

          {courseSubTab === 'lessons' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Lesson Sidebar */}
              <div className="lg:col-span-4 space-y-2.5">
                {courseDetail.lessons.map((l) => {
                  const isActive = l.id === activeLessonId;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        setActiveLessonId(l.id);
                        setQuizAnswers({});
                        setQuizFeedback(null);
                      }}
                      className={`w-full text-left p-4 rounded-sm border transition-all ${
                        isActive
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-card border-hairline hover:border-primary'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono-meta text-[11px] mb-1">
                        <span className={isActive ? 'text-accent-soft font-semibold' : 'text-ink-muted'}>
                          Modul {l.moduleOrder} · {l.durationMinutes} mnt
                        </span>
                        {l.progressStatus === 'completed' && (
                          <span className={`inline-flex items-center gap-1 font-bold ${isActive ? 'text-accent-soft' : 'text-success'}`}>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {l.quizScore !== null ? `${l.quizScore}` : 'Selesai'}
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-bold leading-snug">{l.title}</div>
                    </button>
                  );
                })}
              </div>

              {/* Active Lesson Content + Quiz */}
              <div className="lg:col-span-8 bg-surface-card rounded-md border border-hairline p-6 sm:p-8">
                {activeLesson ? (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-hairline mb-6">
                      <div>
                        <div className="font-mono-meta text-[11px] uppercase tracking-[0.1em] font-semibold text-secondary mb-1">
                          Modul {activeLesson.moduleOrder} · Estimasi {activeLesson.durationMinutes} menit
                        </div>
                        <h3 className="font-serif-display text-2xl text-ink">
                          {activeLesson.title}
                        </h3>
                      </div>
                      {activeLesson.progressStatus === 'completed' && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-success-soft text-success-ink font-mono-meta text-xs font-bold">
                          <CheckCircle2 className="w-4 h-4" /> Selesai Dipelajari
                        </span>
                      )}
                    </div>

                    <div className="space-y-3 text-ink/85 leading-relaxed mb-8">
                      {activeLesson.contentMarkdown.split('\n').map((rawLine, idx) => {
                        const line = rawLine.trim();
                        if (!line) return <div key={idx} className="h-1" />;
                        const renderInline = (text: string) =>
                          text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).map((part, pIdx) => {
                            if (part.startsWith('**') && part.endsWith('**')) {
                              return (
                                <strong key={pIdx} className="font-semibold text-ink">
                                  {part.slice(2, -2)}
                                </strong>
                              );
                            }
                            if (part.startsWith('*') && part.endsWith('*')) {
                              return <em key={pIdx}>{part.slice(1, -1)}</em>;
                            }
                            if (part.startsWith('`') && part.endsWith('`')) {
                              return (
                                <code
                                  key={pIdx}
                                  className="px-1.5 py-0.5 rounded-sm bg-info-soft text-info-ink text-xs font-mono"
                                >
                                  {part.slice(1, -1)}
                                </code>
                              );
                            }
                            return <React.Fragment key={pIdx}>{part}</React.Fragment>;
                          });

                        if (line.startsWith('### ')) {
                          return (
                            <h4
                              key={idx}
                              className="font-serif-display text-lg text-secondary pt-2"
                            >
                              {renderInline(line.slice(4))}
                            </h4>
                          );
                        }
                        if (line.startsWith('- ')) {
                          return (
                            <div key={idx} className="flex items-start gap-2.5 text-sm pl-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" />
                              <span>{renderInline(line.slice(2))}</span>
                            </div>
                          );
                        }
                        if (/^\d+\.\s/.test(line)) {
                          const dotIdx = line.indexOf('.');
                          return (
                            <div key={idx} className="flex items-start gap-2.5 text-sm pl-2">
                              <span className="font-mono-meta font-bold text-secondary shrink-0">
                                {line.slice(0, dotIdx + 1)}
                              </span>
                              <span>{renderInline(line.slice(dotIdx + 2))}</span>
                            </div>
                          );
                        }
                        return (
                          <p key={idx} className="text-sm">
                            {renderInline(line)}
                          </p>
                        );
                      })}
                    </div>

                    {/* Interactive Quiz Section */}
                    {activeLesson.quiz.length > 0 ? (
                      <div className="rounded-md bg-surface border border-hairline p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-serif-display text-lg text-ink">
                            Kuis Evaluasi Mandiri
                          </h4>
                          {activeLesson.quizScore !== null && (
                            <span className="px-3 py-1 rounded-sm bg-secondary text-on-secondary font-mono-meta text-xs font-bold">
                              Skor Terakhir: {activeLesson.quizScore}/100
                            </span>
                          )}
                        </div>

                        <div className="space-y-5">
                          {activeLesson.quiz.map((q, qIdx) => {
                            const result = quizFeedback?.results.find((r) => r.questionId === q.id);
                            return (
                              <div key={q.id} className="bg-surface-card rounded-sm p-4 border border-hairline">
                                <p className="text-sm font-bold text-ink mb-3">
                                  {qIdx + 1}. {q.question}
                                </p>
                                <div className="space-y-2">
                                  {q.options.map((opt, optIdx) => {
                                    const picked = quizAnswers[qIdx] === optIdx;
                                    return (
                                      <label
                                        key={optIdx}
                                        className={`flex items-center gap-3 p-2.5 rounded-sm border cursor-pointer text-sm transition-colors ${
                                          picked
                                            ? 'border-primary bg-info-soft text-info-ink font-semibold'
                                            : 'border-hairline hover:bg-surface'
                                        }`}
                                      >
                                        <input
                                          type="radio"
                                          name={`quiz-${q.id}`}
                                          checked={picked}
                                          onChange={() =>
                                            setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))
                                          }
                                        />
                                        <span>{opt}</span>
                                      </label>
                                    );
                                  })}
                                </div>
                                {result && (
                                  <div
                                    className={`mt-3 p-2.5 rounded-sm text-xs border ${
                                      result.correct
                                        ? 'bg-success-soft text-success-ink border-secondary/30'
                                        : 'bg-warning-soft text-warning-ink border-accent/40'
                                    }`}
                                  >
                                    <strong>{result.correct ? 'Benar!' : 'Perlu dicek lagi:'}</strong>{' '}
                                    {result.explanation}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          disabled={savingProgress}
                          onClick={() => void handleCompleteLesson(true)}
                          className="mt-5 sdk-btn-accent min-h-[44px] disabled:opacity-60"
                        >
                          {savingProgress ? 'Menilai Kuis...' : 'Kirim Jawaban Kuis & Selesaikan Modul'}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={savingProgress}
                        onClick={() => void handleCompleteLesson(false)}
                        className="sdk-btn-primary min-h-[44px]"
                      >
                        Tandai Modul Selesai
                      </button>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-ink-muted">Belum ada materi pada mata pelajaran ini.</p>
                )}
              </div>
            </div>
          ) : (
            /* Assignments List & Submission Forms */
            <div className="space-y-4">
              {courseDetail.assignments.length === 0 ? (
                <div className="bg-surface-card rounded-md border border-hairline p-8 text-center text-sm text-ink-muted">
                  Belum ada tugas pada mata pelajaran ini.
                </div>
              ) : (
                courseDetail.assignments.map((a) => (
                  <div
                    key={a.id}
                    className="bg-surface-card rounded-md border border-hairline p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-sm bg-info-soft text-info-ink font-mono-meta text-[11px] font-semibold mb-1.5">
                          {a.assignmentType} · Maks {a.maxScore}
                        </span>
                        <h3 className="font-serif-display text-xl text-ink">{a.title}</h3>
                        <p className="text-xs text-ink-muted mt-1">Tenggat: {a.dueDate}</p>
                      </div>
                      {a.submission && (
                        <span
                          className={`px-3 py-1 rounded-sm font-mono-meta text-xs font-bold ${
                            a.submission.status === 'graded'
                              ? 'bg-success-soft text-success-ink'
                              : a.submission.status === 'revision'
                              ? 'bg-warning-soft text-warning-ink'
                              : 'bg-info-soft text-info-ink'
                          }`}
                        >
                          {a.submission.status === 'graded'
                            ? `Dinilai: ${a.submission.score}/${a.maxScore}`
                            : a.submission.status === 'revision'
                            ? 'Perlu Revisi'
                            : 'Menunggu Penilaian Guru'}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-ink/85 bg-surface p-4 rounded-sm border border-hairline">
                      {a.instructions}
                    </p>

                    {a.submission?.feedback && (
                      <div className="p-4 rounded-sm bg-success-soft border-l-2 border-secondary border-y border-r border-secondary/25 text-sm text-success-ink">
                        <div className="font-mono-meta font-bold text-[11px] uppercase tracking-wide mb-1 flex items-center gap-1.5">
                          <FileCheck2 className="w-4 h-4" /> Umpan Balik Guru:
                        </div>
                        {a.submission.feedback}
                      </div>
                    )}

                    <div>
                      <label className="block font-mono-meta text-[11px] font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
                        Jawaban Tugas Anda
                      </label>
                      <textarea
                        rows={3}
                        value={answerDrafts[a.id] || ''}
                        onChange={(e) =>
                          setAnswerDrafts((prev) => ({ ...prev, [a.id]: e.target.value }))
                        }
                        placeholder="Tuliskan jawaban atau laporan pekerjaanmu di sini..."
                        className="w-full px-4 py-3 rounded-sm border border-hairline bg-surface text-base sm:text-sm focus:outline-none focus:border-primary"
                      />
                      <button
                        type="button"
                        disabled={submittingAsgId === a.id}
                        onClick={() => void handleSubmitAssignment(a.id)}
                        className="mt-3 sdk-btn-accent min-h-[44px] py-2.5 disabled:opacity-60"
                      >
                        <Send className="w-4 h-4" />
                        {submittingAsgId === a.id
                          ? 'Menyimpan...'
                          : a.submission
                          ? 'Perbarui Jawaban'
                          : 'Kumpulkan Tugas'}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: PROGRESS REPORT */}
      {activeTab === 'report' && (
        <div className="space-y-6">
          {reports.length === 0 ? (
            <div className="bg-surface-card rounded-md border border-hairline p-10 text-center">
              <ClipboardList className="w-10 h-10 text-ink-muted/60 mx-auto mb-3" />
              <p className="text-sm text-ink-muted">
                Rapor Perkembangan belum diterbitkan oleh Wali Kelas.
              </p>
            </div>
          ) : (
            reports.map((rpt) => <ProgressReportCard key={rpt.id} report={rpt} />)
          )}
        </div>
      )}
    </PortalShell>
  );
}
