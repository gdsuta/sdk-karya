import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  LayoutDashboard,
  Mail,
  Send,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { PortalShell, type PortalTab } from '../../components/PortalShell';
import { ProgressReportCard } from '../../components/ProgressReportCard';
import { api } from '../../lib/api';
import type {
  CourseItem,
  MessageItem,
  ProgressReportItem,
} from '../../../shared/types';

interface ParentChildSummary {
  id: string;
  nis: string;
  nisn: string;
  fullName: string;
  classId: string;
  className: string;
  gradeLevel: number;
  extracurriculars: string[];
  homeroomTeacherId: string;
  homeroomTeacherName: string;
  metrics: {
    totalLessons: number;
    completedLessons: number;
    avgAcademic: number;
    avgCharacter: number;
    pendingAssignments: number;
    recentAttendance: Record<string, number>;
  };
}

export function ParentPortal() {
  const [activeTab, setActiveTab] = useState('overview');
  const [children, setChildren] = useState<ParentChildSummary[]>([]);
  const [selectedChildId, setSelectedChildId] = useState<string>('');
  const [reports, setReports] = useState<ProgressReportItem[]>([]);
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [attendance, setAttendance] = useState<{ date: string; status: string; note: string }[]>([]);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [msgSubject, setMsgSubject] = useState('');
  const [msgBody, setMsgBody] = useState('');
  const [sendingMsg, setSendingMsg] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(''), 3500);
  };

  const loadOverview = async () => {
    const res = await api.get<{ children: ParentChildSummary[]; unreadMessages: number }>(
      '/api/portal/overview'
    );
    setChildren(res.children);
    setUnreadCount(res.unreadMessages);
    if (!selectedChildId && res.children.length > 0) {
      setSelectedChildId(res.children[0].id);
    }
  };

  const loadChildDetails = async (childId: string) => {
    const [rptRes, crsRes, attRes] = await Promise.all([
      api.get<{ reports: ProgressReportItem[] }>(
        `/api/portal/progress-reports?studentId=${encodeURIComponent(childId)}`
      ),
      api.get<{ courses: CourseItem[] }>(
        `/api/lms/courses?studentId=${encodeURIComponent(childId)}`
      ),
      api.get<{ records: { date: string; status: string; note: string }[] }>(
        `/api/portal/attendance?studentId=${encodeURIComponent(childId)}`
      ),
    ]);
    setReports(rptRes.reports);
    setCourses(crsRes.courses);
    setAttendance(attRes.records);
  };

  const loadMessages = async () => {
    const res = await api.get<{ messages: MessageItem[] }>('/api/portal/messages');
    setMessages(res.messages);
  };

  useEffect(() => {
    void loadOverview();
    void loadMessages();
  }, []);

  useEffect(() => {
    if (selectedChildId) {
      void loadChildDetails(selectedChildId);
    }
  }, [selectedChildId]);

  const activeChild = children.find((c) => c.id === selectedChildId) || children[0] || null;

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChild || !activeChild.homeroomTeacherId) return;
    setSendingMsg(true);
    try {
      await api.post('/api/portal/messages', {
        studentId: activeChild.id,
        recipientUserId: activeChild.homeroomTeacherId,
        subject: msgSubject,
        body: msgBody,
      });
      setMsgSubject('');
      setMsgBody('');
      showToast(`Pesan berhasil dikirim ke ${activeChild.homeroomTeacherName}.`);
      await loadMessages();
    } finally {
      setSendingMsg(false);
    }
  };

  const handleMarkRead = async (id: string) => {
    await api.patch(`/api/portal/messages/${id}/read`, {});
    await loadMessages();
    await loadOverview();
  };

  const tabs: PortalTab[] = [
    { id: 'overview', label: 'Ringkasan Anak', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'report', label: 'Rapor Perkembangan', icon: <Award className="w-4 h-4" /> },
    { id: 'lms', label: 'Progres LMS', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'attendance', label: 'Rekap Kehadiran', icon: <CalendarCheck className="w-4 h-4" /> },
    {
      id: 'messages',
      label: 'Pesan Wali Kelas',
      icon: <Mail className="w-4 h-4" />,
      badge: unreadCount,
    },
  ];

  const childSwitcher =
    children.length > 0 ? (
      <div className="hidden sm:flex items-center gap-2">
        <span className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink-muted hidden md:inline">Pantau Anak:</span>
        <select
          value={selectedChildId}
          onChange={(e) => setSelectedChildId(e.target.value)}
          className="px-3 py-1.5 rounded-sm border border-hairline text-xs sm:text-sm font-semibold text-ink bg-surface-card focus:outline-none focus:border-primary"
        >
          {children.map((ch) => (
            <option key={ch.id} value={ch.id}>
              {ch.fullName} ({ch.className})
            </option>
          ))}
        </select>
      </div>
    ) : null;

  return (
    <PortalShell
      portalTitle="Portal Orang Tua"
      portalSubtitle="Pantau perkembangan akademik, karakter 4 pilar, kehadiran & LMS anak secara langsung"
      tabs={tabs}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      headerExtra={childSwitcher}
    >
      {toast && (
        <div className="mb-5 px-4 py-3 rounded-sm bg-success text-on-semantic text-sm font-medium border border-secondary flex items-center gap-2 no-print">
          <CheckCircle2 className="w-4 h-4" />
          {toast}
        </div>
      )}

      {/* Multi-Child Selector Pills (always accessible on mobile with >=44px touch height) */}
      {children.length > 1 && (
        <div className="mb-6 grid grid-cols-1 sm:flex sm:flex-wrap gap-2 no-print">
          {children.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setSelectedChildId(ch.id)}
              className={`min-h-[44px] px-4 py-2.5 rounded-sm text-sm font-semibold border transition-colors duration-fast flex items-center gap-2 ${
                ch.id === activeChild?.id
                  ? 'bg-primary text-accent border-primary'
                  : 'bg-surface-card text-ink border-hairline hover:border-primary'
              }`}
            >
              <UserCheck className="w-4 h-4 shrink-0" />
              <span className="truncate">{ch.fullName}</span>
              <span className="font-mono-meta text-[11px] opacity-80 shrink-0">({ch.className})</span>
            </button>
          ))}
        </div>
      )}

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && activeChild && (
        <div className="space-y-6">
          <div className="bg-primary text-on-primary border border-hairline-dark p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="sdk-eyebrow-dark mb-1">
                {activeChild.className} · NIS {activeChild.nis} · NISN {activeChild.nisn}
              </div>
              <h2 className="font-serif-display text-2xl sm:text-3xl text-white mb-2">
                {activeChild.fullName}
              </h2>
              <p className="text-sm text-on-primary/75">
                Wali Kelas: <strong className="text-white">{activeChild.homeroomTeacherName}</strong>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('report')}
                className="sdk-btn-accent py-2.5 px-5"
              >
                Lihat & Cetak Rapor
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('messages')}
                className="px-5 py-2.5 rounded-sm border border-hairline-dark font-mono-meta text-xs uppercase tracking-[0.1em] text-on-primary hover:bg-white/10"
              >
                Hubungi Wali Kelas
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-primary/15 border border-hairline">
            <div className="bg-surface-card p-5">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-1">Rata-rata Akademik</div>
              <div className="font-serif-display text-3xl text-secondary">
                {activeChild.metrics.avgAcademic || '-'}
              </div>
              <div className="text-xs text-ink-muted mt-1">Kurikulum Merdeka</div>
            </div>
            <div className="bg-surface-card p-5">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-1">Indeks 4 Pilar Karakter</div>
              <div className="font-serif-display text-3xl text-ink">
                {activeChild.metrics.avgCharacter || '-'}
              </div>
              <div className="text-xs text-ink-muted mt-1">Disiplin · Jujur · Terampil · Mandiri</div>
            </div>
            <div className="bg-surface-card p-5">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-1">Penyelesaian Modul LMS</div>
              <div className="font-serif-display text-3xl text-ink">
                {activeChild.metrics.completedLessons}/{activeChild.metrics.totalLessons}
              </div>
              <div className="text-xs text-ink-muted mt-1">
                {activeChild.metrics.pendingAssignments} tugas belum dikumpulkan
              </div>
            </div>
            <div className="bg-surface-card p-5">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-1">Kehadiran Terakhir</div>
              <div className="font-serif-display text-3xl text-ink">
                {activeChild.metrics.recentAttendance.hadir || 0} Hadir
              </div>
              <div className="text-xs text-ink-muted mt-1">
                Sakit: {activeChild.metrics.recentAttendance.sakit || 0} · Izin:{' '}
                {activeChild.metrics.recentAttendance.izin || 0} · Alpa:{' '}
                {activeChild.metrics.recentAttendance.alpa || 0}
              </div>
            </div>
          </div>

          {/* Extracurriculars & Quick LMS progress */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-surface-card rounded-md border border-hairline p-6">
              <h3 className="font-serif-display text-lg text-ink mb-4">
                Progres Belajar per Mata Pelajaran
              </h3>
              <div className="space-y-4">
                {courses.map((c) => {
                  const pct =
                    c.lessonCount > 0
                      ? Math.round(((c.completedLessons || 0) / c.lessonCount) * 100)
                      : 0;
                  return (
                    <div key={c.id}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-semibold text-ink">{c.title}</span>
                        <span className="font-mono-meta text-xs font-bold text-secondary">
                          {c.completedLessons || 0}/{c.lessonCount} modul ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 bg-primary/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-secondary rounded-full transition-all duration-slow"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface-card rounded-md border border-hairline p-6">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="w-5 h-5 text-secondary" />
                <h3 className="font-serif-display text-lg text-ink">
                  Ekstrakurikuler Diikuti
                </h3>
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {activeChild.extracurriculars.map((ek) => (
                  <span
                    key={ek}
                    className="px-3 py-1.5 rounded-sm bg-info-soft text-info-ink border border-primary/15 text-xs font-semibold"
                  >
                    {ek}
                  </span>
                ))}
              </div>
              {reports[0] && (
                <div className="p-4 rounded-sm bg-warning-soft border-l-2 border-accent border-y border-r border-accent/25 text-xs text-warning-ink leading-relaxed">
                  <div className="font-bold mb-1">Catatan Wali Kelas Terbaru:</div>
                  {reports[0].homeroomNotes}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PROGRESS REPORT */}
      {activeTab === 'report' && (
        <div className="space-y-6">
          {reports.length === 0 ? (
            <div className="bg-surface-card rounded-md border border-hairline p-10 text-center text-sm text-ink-muted">
              Rapor perkembangan untuk anak ini belum diterbitkan.
            </div>
          ) : (
            reports.map((rpt) => <ProgressReportCard key={rpt.id} report={rpt} />)
          )}
        </div>
      )}

      {/* TAB 3: LMS PROGRESS */}
      {activeTab === 'lms' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((c) => {
            const pct =
              c.lessonCount > 0
                ? Math.round(((c.completedLessons || 0) / c.lessonCount) * 100)
                : 0;
            return (
              <div
                key={c.id}
                className="bg-surface-card rounded-md border border-hairline overflow-hidden"
              >
                <div className="p-4 text-white" style={{ backgroundColor: c.coverColor }}>
                  <div className="text-xs opacity-85 font-mono">{c.code}</div>
                  <h3 className="font-serif-display text-lg">{c.title}</h3>
                </div>
                <div className="p-5 space-y-3">
                  <p className="text-xs text-ink-muted">{c.description}</p>
                  <div className="text-xs text-ink-muted">Guru: {c.teacherName}</div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-ink-muted">Modul Selesai</span>
                      <span className="font-mono-meta font-bold text-secondary">
                        {c.completedLessons || 0}/{c.lessonCount} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 bg-primary/10 rounded-full overflow-hidden">
                      <div className="h-full bg-secondary transition-all duration-slow" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                  <div className="text-xs text-ink-muted pt-1">
                    Total Tugas Aktif: <strong className="text-ink">{c.assignmentCount}</strong>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 4: ATTENDANCE */}
      {activeTab === 'attendance' && (
        <div className="bg-surface-card rounded-md border border-hairline overflow-hidden">
          <div className="p-6 border-b border-hairline">
            <h3 className="font-serif-display text-xl text-ink">
              Riwayat Kehadiran — {activeChild?.fullName}
            </h3>
            <p className="text-xs text-ink-muted mt-1">
              Dicatat langsung oleh Wali Kelas dan Tata Usaha SDK Karya Singaraja.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-surface font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink-muted border-b border-hairline">
                <tr>
                  <th className="px-6 py-3">Tanggal</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Catatan Guru</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary/15">
                {attendance.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-6 py-8 text-center text-ink-muted">
                      Belum ada catatan kehadiran.
                    </td>
                  </tr>
                ) : (
                  attendance.map((rec, idx) => (
                    <tr key={idx} className="hover:bg-surface/60">
                      <td className="px-6 py-3.5 font-mono-meta text-xs font-semibold text-ink">{rec.date}</td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`px-2.5 py-1 rounded-sm font-mono-meta text-[11px] font-bold uppercase ${
                            rec.status === 'hadir'
                              ? 'bg-success-soft text-success-ink'
                              : rec.status === 'sakit'
                              ? 'bg-warning-soft text-warning-ink'
                              : rec.status === 'izin'
                              ? 'bg-info-soft text-info-ink'
                              : 'bg-danger-soft text-danger-ink'
                          }`}
                        >
                          {rec.status}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-ink-muted">{rec.note || '-'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: MESSAGES */}
      {activeTab === 'messages' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-surface-card rounded-md border border-hairline p-6 self-start">
            <h3 className="font-serif-display text-lg text-ink mb-1">
              Kirim Pesan ke Wali Kelas
            </h3>
            <p className="text-xs text-ink-muted mb-4">
              Penerima: <strong className="text-ink">{activeChild?.homeroomTeacherName}</strong> (Terkait:{' '}
              {activeChild?.fullName})
            </p>
            <form onSubmit={handleSendMessage} className="space-y-3">
              <div>
                <label className="block font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink-muted mb-1">Subjek</label>
                <input
                  required
                  type="text"
                  value={msgSubject}
                  onChange={(e) => setMsgSubject(e.target.value)}
                  placeholder="Contoh: Izin / konsultasi belajar"
                  className="w-full px-3.5 py-2.5 rounded-sm border border-hairline bg-surface text-base sm:text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink-muted mb-1">Isi Pesan</label>
                <textarea
                  required
                  rows={4}
                  value={msgBody}
                  onChange={(e) => setMsgBody(e.target.value)}
                  placeholder="Tuliskan pesan Anda untuk Wali Kelas..."
                  className="w-full px-3.5 py-2.5 rounded-sm border border-hairline bg-surface text-base sm:text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <button
                type="submit"
                disabled={sendingMsg}
                className="w-full sdk-btn-accent min-h-[44px] py-2.5"
              >
                <Send className="w-4 h-4" />
                {sendingMsg ? 'Mengirim...' : 'Kirim Pesan Resmi'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <h3 className="font-serif-display text-lg text-ink">Riwayat Percakapan</h3>
            {messages.length === 0 ? (
              <div className="bg-surface-card rounded-md border border-hairline p-8 text-center text-sm text-ink-muted">
                Belum ada pesan.
              </div>
            ) : (
              messages.map((m) => (
                <div
                  key={m.id}
                  className={`bg-surface-card rounded-md border p-5 ${
                    !m.isRead && m.senderRole !== 'parent'
                      ? 'border-secondary border-l-4'
                      : 'border-hairline'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="font-mono-meta text-[11px] font-semibold text-secondary">
                      {m.senderName} → {m.recipientName} · Murid: {m.studentName}
                    </div>
                    <div className="font-mono-meta text-[10px] text-ink-muted">{m.createdAt}</div>
                  </div>
                  <h4 className="font-bold text-sm text-ink mb-1.5">{m.subject}</h4>
                  <p className="text-sm text-ink/85 leading-relaxed">{m.body}</p>
                  {!m.isRead && m.senderRole !== 'parent' && (
                    <button
                      type="button"
                      onClick={() => void handleMarkRead(m.id)}
                      className="mt-3 font-mono-meta text-[11px] uppercase tracking-[0.1em] font-semibold text-secondary hover:underline"
                    >
                      Tandai Sudah Dibaca
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </PortalShell>
  );
}
