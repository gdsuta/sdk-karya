import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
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
    title: 'Observasi Kesiapan',
    desc: 'Calon murid mengikuti sesi pengenalan lingkungan belajar dan observasi kesiapan sekolah dasar.',
  },
  {
    num: '04',
    title: 'Wawancara & Daftar Ulang',
    desc: 'Dialog komitmen pendidikan karakter bersama orang tua dan konfirmasi penerimaan resmi.',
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
    <div className="bg-surface text-ink">
      <section className="bg-primary text-on-primary py-16 px-4 sm:px-6 lg:px-8 border-b border-hairline-dark">
        <div className="max-w-7xl mx-auto">
          <p className="sdk-eyebrow-dark mb-3">05 / Sistem Penerimaan Murid Baru (SPMB / PPDB)</p>
          <h1 className="font-serif-display text-4xl sm:text-5xl text-white mb-4">
            Pendaftaran Murid Baru SDK Karya Singaraja
          </h1>
          <p className="text-base text-on-primary/75 max-w-2xl mb-10">
            Bergabunglah bersama keluarga besar Yayasan Insan Mandiri Denpasar — membentuk generasi yang Disiplin, Jujur, Terampil, dan Mandiri.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 border border-hairline-dark divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            <div className="p-6">
              <div className="font-serif-display text-3xl text-accent mb-1">30 Juni</div>
              <div className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-on-primary/70">
                Batas Akhir Gelombang Utama
              </div>
            </div>
            <div className="p-6">
              <div className="font-serif-display text-3xl text-accent mb-1">3 Jalur</div>
              <div className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-on-primary/70">
                Reguler · Prestasi · Domisili
              </div>
            </div>
            <div className="p-6">
              <div className="font-serif-display text-3xl text-accent mb-1">100%</div>
              <div className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-on-primary/70">
                Transparan & Terpantau Panitia
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-muted border-b border-hairline py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif-display text-3xl text-ink mb-8">
            Tahapan <span className="italic text-secondary">Pendaftaran</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-primary/15 border border-hairline">
            {STEPS.map((st) => (
              <div key={st.num} className="bg-surface-card p-6">
                <div className="font-mono-meta text-xs font-bold text-secondary mb-4">{st.num}</div>
                <h3 className="font-serif-display text-xl text-ink mb-2">{st.title}</h3>
                <p className="text-xs text-ink-muted leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-surface-card border border-hairline p-6 sm:p-10 relative">
          <span className="pointer-events-none absolute -top-px -left-px w-4 h-4 border-t-2 border-l-2 border-primary" />
          <span className="pointer-events-none absolute -top-px -right-px w-4 h-4 border-t-2 border-r-2 border-primary" />
          <span className="pointer-events-none absolute -bottom-px -left-px w-4 h-4 border-b-2 border-l-2 border-primary" />
          <span className="pointer-events-none absolute -bottom-px -right-px w-4 h-4 border-b-2 border-r-2 border-primary" />

          <p className="sdk-eyebrow mb-2">Formulir Resmi</p>
          <h2 className="font-serif-display text-3xl text-ink mb-2">Pendaftaran PPDB Online</h2>
          <p className="text-sm text-ink-muted mb-8">
            Data pendaftaran langsung masuk ke sistem verifikasi Panitia SPMB SDK Karya Singaraja.
          </p>

          {success ? (
            <div className="border border-secondary bg-success-soft p-6 text-success-ink">
              <div className="flex items-center gap-2 font-bold text-lg mb-2">
                <CheckCircle2 className="w-6 h-6" />
                Pendaftaran Berhasil Dicatat!
              </div>
              <p className="text-sm mb-4">{success.message}</p>
              <div className="inline-block px-4 py-2 bg-secondary text-on-secondary font-mono-meta text-sm font-bold mb-4">
                Kode Registrasi: {success.code}
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setSuccess(null)}
                  className="font-mono-meta text-xs uppercase tracking-[0.12em] font-semibold underline"
                >
                  Daftarkan Calon Murid Lain
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-3.5 border border-danger bg-danger-soft text-sm text-danger-ink">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted mb-1.5">
                    Nama Lengkap Calon Murid *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.studentName}
                    onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                    placeholder="Contoh: Putu Aditya Pratama"
                    className="w-full px-3.5 py-2.5 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted mb-1.5">
                    Tanggal Lahir *
                  </label>
                  <input
                    required
                    type="date"
                    value={form.birthDate}
                    onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted mb-1.5">
                    NISN / NIK (Opsional)
                  </label>
                  <input
                    type="text"
                    value={form.nisn}
                    onChange={(e) => setForm({ ...form, nisn: e.target.value })}
                    placeholder="Nomor induk jika ada"
                    className="w-full px-3.5 py-2.5 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted mb-1.5">
                    Jalur Pendaftaran *
                  </label>
                  <select
                    value={form.track}
                    onChange={(e) => setForm({ ...form, track: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                  >
                    <option value="Reguler">Jalur Reguler</option>
                    <option value="Prestasi">Jalur Prestasi</option>
                    <option value="Zonasi">Jalur Domisili / Buleleng</option>
                  </select>
                </div>
                <div>
                  <label className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted mb-1.5">
                    Asal TK / PAUD
                  </label>
                  <input
                    type="text"
                    value={form.previousSchool}
                    onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
                    placeholder="Contoh: TK Katolik Karya"
                    className="w-full px-3.5 py-2.5 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted mb-1.5">
                    Nama Orang Tua / Wali *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.parentName}
                    onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                    placeholder="Nama lengkap orang tua"
                    className="w-full px-3.5 py-2.5 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted mb-1.5">
                    Nomor WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.parentWhatsapp}
                    onChange={(e) => setForm({ ...form, parentWhatsapp: e.target.value })}
                    placeholder="08123456789"
                    className="w-full px-3.5 py-2.5 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted mb-1.5">
                    Alamat E-mail *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.parentEmail}
                    onChange={(e) => setForm({ ...form, parentEmail: e.target.value })}
                    placeholder="nama@email.com"
                    className="w-full px-3.5 py-2.5 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted mb-1.5">
                  Alamat Tempat Tinggal *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Tuliskan alamat lengkap di Buleleng / Singaraja..."
                  className="w-full px-3.5 py-2.5 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="sdk-btn-primary disabled:opacity-60"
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
