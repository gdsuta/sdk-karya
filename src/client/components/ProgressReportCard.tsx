import React from 'react';
import { Award, GraduationCap, Printer, ShieldCheck } from 'lucide-react';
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
    { name: 'Disiplin', score: report.characterDisiplin, color: 'bg-[#1e3a8a]' },
    { name: 'Jujur', score: report.characterJujur, color: 'bg-emerald-600' },
    { name: 'Terampil', score: report.characterTerampil, color: 'bg-amber-500' },
    { name: 'Mandiri', score: report.characterMandiri, color: 'bg-indigo-600' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 print-report-sheet">
      {/* Official Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b-2 border-[#0f172a]">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-xl bg-[#0f172a] text-[#facc15] flex items-center justify-center shrink-0">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#1e3a8a] font-bold">
              {SCHOOL_INFO.foundation}
            </p>
            <h2 className="font-serif-display text-2xl text-[#0f172a]">
              LAPORAN PERKEMBANGAN MURID
            </h2>
            <p className="text-xs text-slate-600">
              {SCHOOL_INFO.name} · {SCHOOL_INFO.address} · Kurikulum Merdeka
            </p>
          </div>
        </div>

        {showPrintButton && (
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0f172a] text-[#facc15] font-semibold text-xs hover:bg-[#1e293b] transition-colors self-start"
          >
            <Printer className="w-4 h-4" />
            Cetak / Simpan PDF
          </button>
        )}
      </div>

      {/* Student Metadata */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-5 border-b border-slate-200 text-sm">
        <div>
          <div className="text-xs text-slate-500">Nama Murid</div>
          <div className="font-bold text-[#0f172a]">{report.studentName}</div>
        </div>
        <div>
          <div className="text-xs text-slate-500">NIS / NISN</div>
          <div className="font-semibold text-[#0f172a]">
            {report.nis} / {report.nisn}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500">Kelas & Semester</div>
          <div className="font-semibold text-[#0f172a]">
            {report.className} · {report.semester}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500">Wali Kelas</div>
          <div className="font-semibold text-[#0f172a]">{report.homeroomTeacherName}</div>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
        <div className="rounded-xl bg-[#fafcff] border border-slate-200 p-4">
          <div className="text-xs text-slate-500 mb-1">Rata-rata Capaian Akademik</div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif-display text-3xl font-bold text-[#1e3a8a]">
              {avgAcademic}
            </span>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
              {avgAcademic >= 90 ? 'Sangat Baik' : avgAcademic >= 80 ? 'Baik' : 'Berkembang'}
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-[#fafcff] border border-slate-200 p-4">
          <div className="text-xs text-slate-500 mb-1">Indeks 4 Pilar Karakter</div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif-display text-3xl font-bold text-[#0f172a]">
              {avgCharacter}
            </span>
            <span className="text-xs text-slate-600">/ 100 · SDK TETRALOGI</span>
          </div>
        </div>

        <div className="rounded-xl bg-[#fafcff] border border-slate-200 p-4">
          <div className="text-xs text-slate-500 mb-1">Tingkat Kehadiran</div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif-display text-3xl font-bold text-emerald-700">
              {attendancePct}%
            </span>
            <span className="text-xs text-slate-600">
              ({report.attendanceHadir} Hadir · {report.attendanceSakit}S / {report.attendanceIzin}I /{' '}
              {report.attendanceAlpa}A)
            </span>
          </div>
        </div>
      </div>

      {/* Section A: Academic Scores */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Award className="w-5 h-5 text-[#1e3a8a]" />
          <h3 className="font-serif-display text-lg text-[#0f172a]">
            A. Capaian Akademik (Kurikulum Merdeka)
          </h3>
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#0f172a] text-white text-xs uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Mata Pelajaran</th>
                <th className="px-4 py-3 text-center w-24">Nilai</th>
                <th className="px-4 py-3 text-center w-24">Predikat</th>
                <th className="px-4 py-3">Catatan Capaian Kompetensi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {report.academicScores.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="px-4 py-3.5 font-semibold text-[#0f172a]">{item.subject}</td>
                  <td className="px-4 py-3.5 text-center font-bold text-[#1e3a8a]">{item.score}</td>
                  <td className="px-4 py-3.5 text-center">
                    <span
                      className={`inline-block w-8 py-0.5 rounded-full text-xs font-bold ${
                        item.predicate === 'A'
                          ? 'bg-emerald-100 text-emerald-800'
                          : item.predicate === 'B'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {item.predicate}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-700 leading-relaxed">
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
          <ShieldCheck className="w-5 h-5 text-[#1e3a8a]" />
          <h3 className="font-serif-display text-lg text-[#0f172a]">
            B. Evaluasi Empat Pilar Karakter SDK Karya
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {pillars.map((p) => (
            <div key={p.name} className="rounded-xl border border-slate-200 p-4 bg-[#fafcff]">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="font-bold text-[#0f172a]">{p.name}</span>
                <span className="font-bold text-[#1e3a8a]">{p.score}</span>
              </div>
              <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${p.color}`}
                  style={{ width: `${Math.min(100, Math.max(0, p.score))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-[#fafcff] border border-slate-200 p-4 text-sm text-slate-700 leading-relaxed">
          <strong className="text-[#0f172a]">Deskripsi Perkembangan Karakter:</strong>{' '}
          {report.characterNotes}
        </div>
      </div>

      {/* Section C: Ekstrakurikuler & Catatan Wali Kelas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="rounded-xl border border-slate-200 p-5">
          <h4 className="font-serif-display text-base text-[#0f172a] mb-2">
            C. Ekstrakurikuler & Pengembangan Bakat
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed">
            {report.extracurricularNotes || 'Aktif mengikuti kegiatan ekstrakurikuler sekolah.'}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 p-5 bg-amber-50/40">
          <h4 className="font-serif-display text-base text-[#0f172a] mb-2">
            D. Catatan & Motivasi Wali Kelas
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed">{report.homeroomNotes}</p>
        </div>
      </div>

      {/* Signature Footer */}
      <div className="pt-6 border-t border-slate-200 grid grid-cols-2 gap-8 text-center text-xs text-slate-700">
        <div>
          <p>Mengetahui,</p>
          <p className="font-semibold text-[#0f172a] mb-12">{SCHOOL_INFO.principalTitle}</p>
          <p className="font-bold text-[#0f172a] underline">{SCHOOL_INFO.principalName}</p>
        </div>
        <div>
          <p>Singaraja, {report.updatedAt?.slice(0, 10)}</p>
          <p className="font-semibold text-[#0f172a] mb-12">Wali Kelas {report.className}</p>
          <p className="font-bold text-[#0f172a] underline">{report.homeroomTeacherName}</p>
        </div>
      </div>
    </div>
  );
}
