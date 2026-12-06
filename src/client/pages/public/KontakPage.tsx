import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Send } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolData';
import { api } from '../../lib/api';

export function KontakPage() {
  const [form, setForm] = useState({ fullName: '', email: '', whatsapp: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setSubmitting(true);
    try {
      const res = await api.post<{ message: string }>('/api/public/contact', form);
      setSuccessMsg(res.message);
      setForm({ fullName: '', email: '', whatsapp: '', message: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mengirim pesan.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-surface text-ink">
      <section className="border-b border-hairline py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 border-l-2 border-primary pl-6">
            <p className="sdk-eyebrow mb-3">06 / Tata Usaha & Humas</p>
            <h1 className="font-serif-display text-4xl sm:text-5xl text-ink leading-[1.12] mb-5">
              Layanan Komunikasi <span className="italic text-secondary">Resmi Sekolah</span>
            </h1>
            <p className="text-base text-ink-muted leading-relaxed mb-8">
              Tata Usaha dan Panitia SPMB SDK Karya Singaraja melayani informasi pendaftaran, layanan orang tua, dan administrasi secara transparan.
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 border-y border-hairline text-sm mb-8">
              <div>
                <dt className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Alamat
                </dt>
                <dd className="text-ink mt-1">{SCHOOL_INFO.address}</dd>
              </div>
              <div>
                <dt className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  WhatsApp Resmi
                </dt>
                <dd className="text-ink mt-1">{SCHOOL_INFO.phoneDisplay}</dd>
              </div>
              <div>
                <dt className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Email
                </dt>
                <dd className="text-ink mt-1">{SCHOOL_INFO.email}</dd>
              </div>
              <div>
                <dt className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Jam Layanan
                </dt>
                <dd className="text-ink mt-1">{SCHOOL_INFO.hours}</dd>
              </div>
            </dl>

            <a
              href={SCHOOL_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="sdk-btn-primary"
            >
              Hubungi via WhatsApp <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-6 border border-hairline bg-surface-card p-3">
            <img
              src={SCHOOL_INFO.images.kontakTeam}
              alt="Tim Tata Usaha dan Guru SDK Karya Singaraja"
              className="w-full object-cover aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      <section className="bg-primary text-on-primary py-section px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="sdk-eyebrow-dark mb-3">Formulir Layanan</p>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-white mb-4">
              Layanan Pertanyaan Langsung
            </h2>
            <p className="text-sm text-on-primary/70 leading-relaxed mb-6">
              Tim Humas dan Panitia SPMB siap merespons pertanyaan mengenai alur pendaftaran, dokumen persyaratan, maupun program akademik dan portal belajar.
            </p>
            <div className="border border-hairline-dark p-5 text-xs text-on-primary/80 space-y-2">
              <div className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-accent-soft">
                Lokasi Kampus
              </div>
              <p>Jl. Kamboja No. 3A, Kaliuntu, Kec. Buleleng, Kabupaten Buleleng, Bali 81116</p>
              <a
                href="https://maps.google.com/?q=SDK+Karya+Singaraja+Jl+Kamboja+No+3A+Buleleng+Bali"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono-meta text-[11px] uppercase tracking-[0.12em] text-accent hover:underline pt-1"
              >
                Buka di Google Maps <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 border border-hairline-dark p-6 sm:p-8">
            {successMsg && (
              <div className="mb-6 p-4 border border-emerald-400/50 bg-emerald-500/10 text-emerald-200 text-sm flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}
            {error && (
              <div className="mb-6 p-4 border border-red-400/50 bg-red-500/10 text-red-200 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-on-primary/75 mb-1.5">
                  Nama Lengkap *
                </label>
                <input
                  required
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Masukkan nama lengkap Anda"
                  className="w-full px-4 py-3 rounded-sm bg-surface-card text-ink text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-on-primary/75 mb-1.5">
                    Alamat E-mail *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="nama@email.com"
                    className="w-full px-4 py-3 rounded-sm bg-surface-card text-ink text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-on-primary/75 mb-1.5">
                    Nomor WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.whatsapp}
                    onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                    placeholder="08123456789"
                    className="w-full px-4 py-3 rounded-sm bg-surface-card text-ink text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-on-primary/75 mb-1.5">
                  Pesan atau Pertanyaan *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tuliskan pertanyaan seputar pendaftaran atau layanan sekolah..."
                  className="w-full px-4 py-3 rounded-sm bg-surface-card text-ink text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <button type="submit" disabled={submitting} className="sdk-btn-accent disabled:opacity-60">
                <Send className="w-4 h-4" />
                {submitting ? 'Mengirim...' : 'Kirim Pesan'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
