import React, { useState } from 'react';
import { CheckCircle2, ClipboardCheck, Send } from 'lucide-react';
import { api } from '../../lib/api';

const STEPS = [
  {
    num: '01',
    title: 'Pendaftaran Online',
    desc: 'Orang tua mengisi formulir PPDB online resmi SDK Karya Singaraja dan mendapatkan kode pendaftaran.',
  },
  {
    num: '02',
    title: 'Verifikasi Berkas',
    desc: 'Panitia SPMB memvalidasi Akta Kelahiran, Kartu Keluarga, dan dokumen pendukung di Tata Usaha.',
  },
  {
    num: '03',
    title: 'Observasi Kesiapan Belajar',
    desc: 'Calon murid mengikuti sesi pengenalan lingkungan belajar dan observasi kesiapan sekolah dasar.',
  },
  {
    num: '04',
    title: 'Wawancara & Daftar Ulang',
    desc: 'Sesi dialog komitmen pendidikan karakter bersama orang tua dan konfirmasi penerimaan resmi.',
  },
];

export function PpdbPage() {
  const [form, setForm] = useState({
    studentName: '',
    nisn: '',
    birthDate: '',
    parentName: '',
    parentWhatsapp: '',
    parentEmail: '',
    track: 'Reguler',
    previousSchool: '',
    address: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState<{ code: string; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await api.post<{ registrationCode: string; message: string }>(
        '/api/public/ppdb',
        form
      );
      setSuccess({ code: res.registrationCode, message: res.message });
      setForm({
        studentName: '',
        nisn: '',
        birthDate: '',
        parentName: '',
        parentWhatsapp: '',
        parentEmail: '',
        track: 'Reguler',
        previousSchool: '',
        address: '',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mengirim pendaftaran.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section className="bg-[#0f172a] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#facc15] mb-3">
            Sistem Penerimaan Murid Baru (SPMB / PPDB)
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl mb-4">
            Pendaftaran Murid Baru SDK Karya Singaraja
          </h1>
          <p className="text-base text-white/80 max-w-2xl mb-10">
            Bergabunglah bersama keluarga besar Yayasan Insan Mandiri Denpasar — membentuk generasi yang Disiplin, Jujur, Terampil, dan Mandiri.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="rounded-xl bg-white/5 border border-white/10 p-5">
              <div className="font-serif-display text-3xl text-[#facc15] mb-1">30 Juni</div>
              <div className="text-xs text-white/75">Batas Akhir Pendaftaran Gelombang Utama</div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-5">
              <div className="font-serif-display text-3xl text-[#facc15] mb-1">3 Jalur</div>
              <div className="text-xs text-white/75">Jalur Reguler, Prestasi, dan Alumni/Keluarga</div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-5">
              <div className="font-serif-display text-3xl text-[#facc15] mb-1">100%</div>
              <div className="text-xs text-white/75">Proses Transparan & Terpantau Panitia</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Tahapan */}
      <section className="bg-[#e7e9ed] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif-display text-3xl text-[#0f172a] mb-10 text-center">
            Tahapan <span className="text-[#1e3a8a]">Pendaftaran</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((st) => (
              <div key={st.num} className="bg-white rounded-xl p-6 border border-[#0f172a]/10">
                <div className="font-serif-display text-3xl font-bold text-[#1e3a8a] mb-3">
                  {st.num}
                </div>
                <h3 className="font-serif-display text-lg text-[#0f172a] mb-2">{st.title}</h3>
                <p className="text-xs text-[#0f172a]/75 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Online Form */}
      <section className="bg-[#fafcff] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-[#0f172a]/10 shadow-sm p-6 sm:p-10">
          <div className="flex items-center gap-3 mb-2">
            <ClipboardCheck className="w-6 h-6 text-[#1e3a8a]" />
            <h2 className="font-serif-display text-2xl sm:text-3xl text-[#0f172a]">
              Formulir Pendaftaran Online
            </h2>
          </div>
          <p className="text-sm text-[#0f172a]/70 mb-8">
            Data pendaftaran akan langsung masuk ke sistem Panitia SPMB SDK Karya Singaraja.
          </p>

          {success ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-emerald-900">
              <div className="flex items-center gap-2 font-bold text-lg mb-2">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                Pendaftaran Berhasil Dicatat!
              </div>
              <p className="text-sm mb-3">{success.message}</p>
              <div className="inline-block px-4 py-2 rounded-lg bg-emerald-600 text-white font-mono text-sm font-bold mb-4">
                Kode Registrasi: {success.code}
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setSuccess(null)}
                  className="text-sm font-semibold text-emerald-800 underline"
                >
                  Daftarkan Calon Murid Lain
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-[#0f172a]/80 mb-1.5">
                    Nama Lengkap Calon Murid *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.studentName}
                    onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                    placeholder="Contoh: Putu Aditya Pratama"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#0f172a]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-[#0f172a]/80 mb-1.5">
                    Tanggal Lahir *
                  </label>
                  <input
                    required
                    type="date"
                    value={form.birthDate}
                    onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#0f172a]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-[#0f172a]/80 mb-1.5">
                    NISN / NIK Anak (Opsional)
                  </label>
                  <input
                    type="text"
                    value={form.nisn}
                    onChange={(e) => setForm({ ...form, nisn: e.target.value })}
                    placeholder="Nomor induk jika ada"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#0f172a]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-[#0f172a]/80 mb-1.5">
                    Jalur Pendaftaran *
                  </label>
                  <select
                    value={form.track}
                    onChange={(e) => setForm({ ...form, track: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#0f172a]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] bg-white"
                  >
                    <option value="Reguler">Jalur Reguler</option>
                    <option value="Prestasi">Jalur Prestasi</option>
                    <option value="Zonasi">Jalur Domisili / Buleleng</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-[#0f172a]/80 mb-1.5">
                    Asal TK / PAUD
                  </label>
                  <input
                    type="text"
                    value={form.previousSchool}
                    onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
                    placeholder="Contoh: TK Katolik Karya"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#0f172a]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-[#0f172a]/80 mb-1.5">
                    Nama Orang Tua / Wali *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.parentName}
                    onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                    placeholder="Nama lengkap orang tua"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#0f172a]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-[#0f172a]/80 mb-1.5">
                    Nomor WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.parentWhatsapp}
                    onChange={(e) => setForm({ ...form, parentWhatsapp: e.target.value })}
                    placeholder="08123456789"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#0f172a]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-[#0f172a]/80 mb-1.5">
                    Alamat E-mail *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.parentEmail}
                    onChange={(e) => setForm({ ...form, parentEmail: e.target.value })}
                    placeholder="nama@email.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#0f172a]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-[#0f172a]/80 mb-1.5">
                  Alamat Tempat Tinggal *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Tuliskan alamat lengkap di Buleleng / Singaraja..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#0f172a]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-[#facc15] text-[#0f172a] font-semibold text-sm hover:bg-[#eab308] disabled:opacity-60 transition-colors shadow-sm"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Mengirim Pendaftaran...' : 'Kirim Pendaftaran PPDB'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
