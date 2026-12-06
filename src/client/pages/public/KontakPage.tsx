import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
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
    <div>
      {/* Top Split */}
      <section className="bg-[#fafcff] py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e3a8a] mb-3">
              Tata Usaha / Humas
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl text-[#0f172a] leading-[1.2] mb-5">
              Layanan Komunikasi <span className="text-[#1e3a8a]">Resmi Sekolah</span>
            </h1>
            <p className="text-base text-[#0f172a]/80 leading-relaxed mb-8">
              Tata Usaha dan Panitia SPMB SDK Karya Singaraja melayani informasi pendaftaran, layanan orang tua, dan administrasi secara transparan.
            </p>

            <div className="space-y-3 mb-8 text-sm text-[#0f172a]/85">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#1e3a8a] shrink-0" />
                <span>{SCHOOL_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#1e3a8a] shrink-0" />
                <span>{SCHOOL_INFO.phoneDisplay}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#1e3a8a] shrink-0" />
                <span>{SCHOOL_INFO.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#1e3a8a] shrink-0" />
                <span>{SCHOOL_INFO.hours}</span>
              </div>
            </div>

            <a
              href={SCHOOL_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#facc15] text-[#0f172a] font-semibold text-sm hover:bg-[#eab308] transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Hubungi via WhatsApp
            </a>
          </div>

          <div className="lg:col-span-6">
            <img
              src={SCHOOL_INFO.images.kontakTeam}
              alt="Tim Tata Usaha dan Guru SDK Karya Singaraja"
              className="w-full rounded-2xl shadow-lg object-cover aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Dark #0f172a Formulir Layanan */}
      <section className="bg-[#0f172a] text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#facc15] font-semibold mb-3">
              Formulir Layanan
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl mb-4">
              Layanan Pertanyaan Langsung
            </h2>
            <p className="text-sm text-white/75 leading-relaxed mb-6">
              Tim Humas dan Panitia SPMB siap merespons pertanyaan mengenai alur pendaftaran, dokumen persyaratan, maupun program akademik dan portal belajar.
            </p>
            <div className="rounded-xl bg-white/5 border border-white/10 p-5 text-xs text-white/80 space-y-2">
              <div className="font-semibold text-[#facc15]">Lokasi Kampus Sekolah</div>
              <p>Jl. Kamboja No. 3A, Kaliuntu, Kec. Buleleng, Kabupaten Buleleng, Bali 81116</p>
              <a
                href="https://maps.google.com/?q=SDK+Karya+Singaraja+Jl+Kamboja+No+3A+Buleleng+Bali"
                target="_blank"
                rel="noreferrer"
                className="inline-block text-[#facc15] hover:underline pt-1"
              >
                Buka di Google Maps →
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            {successMsg && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 text-sm flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}
            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-500/15 border border-red-400/40 text-red-200 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-white/80 mb-1.5">
                  Nama Lengkap *
                </label>
                <input
                  required
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Masukkan nama lengkap Anda"
                  className="w-full px-4 py-3 rounded-lg bg-white text-[#0f172a] text-sm focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-white/80 mb-1.5">
                    Alamat E-mail *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="nama@email.com"
                    className="w-full px-4 py-3 rounded-lg bg-white text-[#0f172a] text-sm focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-white/80 mb-1.5">
                    Nomor WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.whatsapp}
                    onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                    placeholder="08123456789"
                    className="w-full px-4 py-3 rounded-lg bg-white text-[#0f172a] text-sm focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-white/80 mb-1.5">
                  Pesan atau Pertanyaan *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tuliskan pertanyaan seputar pendaftaran atau layanan sekolah..."
                  className="w-full px-4 py-3 rounded-lg bg-white text-[#0f172a] text-sm focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-[#facc15] text-[#0f172a] font-semibold text-sm hover:bg-[#eab308] disabled:opacity-60 transition-colors"
              >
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
