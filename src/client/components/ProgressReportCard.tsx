import React from 'react';
import { Award, Printer, ShieldCheck } from 'lucide-react';
import type { ProgressReportItem } from '../../shared/types';
import { SCHOOL_INFO } from '../data/schoolData';

interface ProgressReportCardProps {
  report: ProgressReportItem;
  showPrintButton?: boolean;
}

export function ProgressReportCard({ report, showPrintButton = true }: ProgressReportCardProps) {
  const avgAcademic = report.academicScores.length
    ? Math.round(
        report.academicScores.reduce((sum, s) => sum + Number(s.score || 0), 0) /
          report.academicScores.length
      )
    : 0;

  const avgCharacter = Math.round(
    (report.characterDisiplin +
      report.characterJujur +
      report.characterTerampil +
      report.characterMandiri) /
      4
  );

  const totalDays =
    report.attendanceHadir +
    report.attendanceSakit +
    report.attendanceIzin +
    report.attendanceAlpa;
  const attendancePct = totalDays > 0 ? Math.round((report.attendanceHadir / totalDays) * 100) : 100;

  const pillars = [
    { index: '01', name: 'Disiplin', score: report.characterDisiplin, color: 'bg-primary' },
    { index: '02', name: 'Jujur', score: report.characterJujur, color: 'bg-secondary' },
    { index: '03', name: 'Terampil', score: report.characterTerampil, color: 'bg-accent' },
    { index: '04', name: 'Mandiri', score: report.characterMandiri, color: 'bg-primary' },
  ];

  return (
    <div className="bg-surface-card border border-hairline p-6 sm:p-10 print-report-sheet">
      {/* Broadsheet Official Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b-2 border-primary">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-primary text-accent flex items-center justify-center font-serif-display font-bold text-lg shrink-0">
            SK
          </div>
          <div>
            <p className="sdk-eyebrow">{SCHOOL_INFO.foundation}</p>
            <h2 className="font-serif-display text-2xl sm:text-3xl text-ink leading-tight">
              Laporan Perkembangan Murid
            </h2>
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted mt-1">
              {SCHOOL_INFO.name} · {SCHOOL_INFO.address} · Kurikulum Merdeka
            </p>
          </div>
        </div>

        {showPrintButton && (
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print sdk-btn-primary min-h-[44px] py-2.5 px-4 text-[11px] self-start"
          >
            <Printer className="w-4 h-4" />
            Cetak / Simpan PDF
          </button>
        )}
      </div>

      {/* Student Metadata Hairline Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-hairline divide-y sm:divide-y-0 sm:divide-x divide-primary/15 text-sm">
        <div className="py-4 sm:pr-4">
          <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            Nama Murid
          </div>
          <div className="font-semibold text-ink mt-1">{report.studentName}</div>
        </div>
        <div className="py-4 sm:px-4">
          <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            NIS / NISN
          </div>
          <div className="font-mono-meta text-xs font-semibold text-ink mt-1">
            {report.nis} / {report.nisn}
          </div>
        </div>
        <div className="py-4 sm:px-4">
          <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            Kelas & Semester
          </div>
          <div className="font-semibold text-ink mt-1">
            {report.className} · {report.semester}
          </div>
        </div>
        <div className="py-4 sm:pl-4">
          <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            Wali Kelas
          </div>
          <div className="font-semibold text-ink mt-1">{report.homeroomTeacherName}</div>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 border-x border-b border-hairline divide-y sm:divide-y-0 sm:divide-x divide-primary/15 mb-8 bg-surface">
        <div className="p-5">
          <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-2">
            Rata-rata Akademik
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="font-serif-display text-4xl text-ink">{avgAcademic}</span>
            <span className="font-mono-meta text-[10px] uppercase px-2 py-0.5 bg-success-soft text-success-ink font-semibold">
              {avgAcademic >= 90 ? 'Sangat Baik' : avgAcademic >= 80 ? 'Baik' : 'Berkembang'}
            </span>
          </div>
        </div>

        <div className="p-5">
          <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-2">
            Indeks 4 Pilar Karakter
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif-display text-4xl text-secondary">{avgCharacter}</span>
            <span className="font-mono-meta text-[10px] uppercase text-ink-muted">
              / 100 · {SCHOOL_INFO.branding}
            </span>
          </div>
        </div>

        <div className="p-5">
          <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-2">
            Tingkat Kehadiran
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif-display text-4xl text-ink">{attendancePct}%</span>
            <span className="font-mono-meta text-[10px] text-ink-muted">
              {report.attendanceHadir}H · {report.attendanceSakit}S · {report.attendanceIzin}I ·{' '}
              {report.attendanceAlpa}A
            </span>
          </div>
        </div>
      </div>

      {/* Section A: Academic Scores */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Award className="w-4 h-4 text-secondary" />
          <h3 className="font-serif-display text-xl text-ink">
            A. Capaian Akademik (Kurikulum Merdeka)
          </h3>
        </div>

        {/* Mobile Stacked Card View (Zero Horizontal Clipping) */}
        <div className="md:hidden print:hidden divide-y divide-primary/15 border border-hairline">
          {report.academicScores.map((item, idx) => (
            <div key={idx} className="p-4 bg-surface space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div className="font-semibold text-sm text-ink">{item.subject}</div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="font-mono-meta text-sm font-bold text-secondary">
                    {item.score}
                  </span>
                  <span
                    className={`inline-block px-2 py-0.5 font-mono-meta text-xs font-bold ${
                      item.predicate === 'A'
                        ? 'bg-success-soft text-success-ink'
                        : item.predicate === 'B'
                        ? 'bg-surface-muted text-ink'
                        : 'bg-warning-soft text-warning-ink'
                    }`}
                  >
                    {item.predicate}
                  </span>
                </div>
              </div>
              <p className="text-xs text-ink-muted leading-relaxed">{item.competencyNote}</p>
            </div>
          ))}
        </div>

        {/* Desktop & Print Broadsheet Table */}
        <div className="hidden md:block print:block overflow-x-auto border border-hairline">
          <table className="w-full text-sm text-left">
            <thead className="bg-primary text-on-primary font-mono-meta text-[11px] uppercase tracking-[0.12em]">
              <tr>
                <th className="px-4 py-3">Mata Pelajaran</th>
                <th className="px-4 py-3 text-center w-24">Nilai</th>
                <th className="px-4 py-3 text-center w-24">Predikat</th>
                <th className="px-4 py-3">Catatan Capaian Kompetensi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/15">
              {report.academicScores.map((item, idx) => (
                <tr key={idx} className="hover:bg-surface">
                  <td className="px-4 py-3.5 font-semibold text-ink">{item.subject}</td>
                  <td className="px-4 py-3.5 text-center font-mono-meta font-bold text-secondary">
                    {item.score}
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <span
                      className={`inline-block w-8 py-0.5 font-mono-meta text-xs font-bold ${
                        item.predicate === 'A'
                          ? 'bg-success-soft text-success-ink'
                          : item.predicate === 'B'
                          ? 'bg-surface-muted text-ink'
                          : 'bg-warning-soft text-warning-ink'
                      }`}
                    >
                      {item.predicate}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-ink-muted leading-relaxed">
                    {item.competencyNote}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section B: 4 Pilar Karakter */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck className="w-4 h-4 text-secondary" />
          <h3 className="font-serif-display text-xl text-ink">
            B. Evaluasi Empat Pilar Karakter SDK Karya
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-primary/15 border border-hairline mb-4">
          {pillars.map((p) => (
            <div key={p.name} className="p-4 bg-surface">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="font-semibold text-ink">
                  <span className="font-mono-meta text-[10px] text-ink-muted mr-1.5">{p.index}</span>
                  {p.name}
                </span>
                <span className="font-mono-meta font-bold text-secondary">{p.score}</span>
              </div>
              <div className="w-full h-2 bg-primary/10 overflow-hidden">
                <div
                  className={`h-full transition-all duration-slow ${p.color}`}
                  style={{ width: `${Math.min(100, Math.max(0, p.score))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="border-l-2 border-secondary bg-surface border-y border-r border-hairline p-4 text-sm text-ink/85 leading-relaxed">
          <strong className="text-ink">Deskripsi Perkembangan Karakter:</strong>{' '}
          {report.characterNotes}
        </div>
      </div>

      {/* Section C & D */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-primary/15 border border-hairline mb-8">
        <div className="bg-surface-card p-5">
          <h4 className="font-serif-display text-base text-ink mb-2">
            C. Ekstrakurikuler & Pengembangan Bakat
          </h4>
          <p className="text-sm text-ink-muted leading-relaxed">
            {report.extracurricularNotes || 'Aktif mengikuti kegiatan ekstrakurikuler sekolah.'}
          </p>
        </div>
        <div className="bg-surface p-5">
          <h4 className="font-serif-display text-base text-ink mb-2">
            D. Catatan & Motivasi Wali Kelas
          </h4>
          <p className="text-sm text-ink-muted leading-relaxed">{report.homeroomNotes}</p>
        </div>
      </div>

      {/* Signatures */}
      <div className="pt-6 border-t border-hairline grid grid-cols-2 gap-8 text-center text-xs text-ink-muted">
        <div>
          <p>Mengetahui,</p>
          <p className="font-semibold text-ink mb-12">{SCHOOL_INFO.principalTitle}</p>
          <p className="font-bold text-ink underline">{SCHOOL_INFO.principalName}</p>
        </div>
        <div>
          <p>Singaraja, {report.updatedAt?.slice(0, 10)}</p>
          <p className="font-semibold text-ink mb-12">Wali Kelas {report.className}</p>
          <p className="font-bold text-ink underline">{report.homeroomTeacherName}</p>
        </div>
      </div>
    </div>
  );
}
