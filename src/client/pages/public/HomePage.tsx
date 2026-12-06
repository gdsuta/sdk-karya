import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ClipboardCheck,
  GraduationCap,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { ACHIEVEMENTS, PRINCIPAL_GREETING, SCHOOL_INFO } from '../../data/schoolData';
import { api } from '../../lib/api';
import type { NewsPostItem } from '../../../shared/types';

export function HomePage() {
  const [news, setNews] = useState<NewsPostItem[]>([]);

  useEffect(() => {
    api
      .get<{ posts: NewsPostItem[] }>('/api/public/news')
      .then((res) => setNews(res.posts.slice(0, 4)))
      .catch(() => setNews([]));
  }, []);

  const marqueeItems = Array.from({ length: 8 }, () => 'DISIPLIN  -  JUJUR  -  TERAMPIL  -  MANDIRI');

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[600px] lg:min-h-[650px] flex flex-col justify-between overflow-hidden bg-[#0f172a]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${SCHOOL_INFO.images.heroCourtyard})` }}
        />
        <div className="absolute inset-0 bg-[#0f172a]/75" />

        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 pt-20 pb-14 max-w-5xl mx-auto">
          <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#fae695] font-medium mb-4">
            {SCHOOL_INFO.foundation}
          </p>
          <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-[72px] leading-[1.2] text-[#fafcff] tracking-tight mb-6">
            SDK KARYA SINGARAJA
          </h1>
          <p className="font-serif-display text-base sm:text-lg text-[#fafcff]/90 max-w-3xl leading-relaxed mb-10">
            Membina generasi murid yang unggul secara akademis, berintegritas moral, serta siap menghadapi tantangan masa depan melalui pendidikan berkarakter.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/fasilitas-sekolah"
              className="px-7 py-3.5 rounded-lg bg-[#facc15] text-[#000000] font-semibold text-sm hover:bg-[#eab308] transition-colors shadow-lg"
            >
              Fasilitas Sekolah
            </Link>
            <Link
              to="/profil"
              className="px-7 py-3.5 rounded-lg bg-[#e7e9ed] text-[#000000] font-semibold text-sm hover:bg-white transition-colors shadow-lg"
            >
              Profil Sekolah
            </Link>
            <Link
              to="/masuk"
              className="px-7 py-3.5 rounded-lg border border-[#facc15]/80 text-[#fafcff] font-semibold text-sm hover:bg-[#facc15] hover:text-[#0f172a] transition-colors"
            >
              Masuk Portal & LMS
            </Link>
          </div>
        </div>

        {/* Iconic bottom marquee strip */}
        <div className="relative z-10 bg-[#0f172a]/60 border-t border-white/15 py-3.5 overflow-hidden">
          <div className="animate-sdk-marquee gap-12 text-xs sm:text-sm tracking-[0.2em] text-[#fafcff]/90 font-medium">
            {marqueeItems.map((text, idx) => (
              <span key={idx} className="whitespace-nowrap px-6">
                {text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CAPAIAN SEKOLAH (#e7e9ed) */}
      <section className="bg-[#e7e9ed] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm text-[#0f172a]/80 mb-2">Capaian Sekolah</p>
          <h2 className="font-serif-display text-3xl sm:text-5xl text-[#0f172a] mb-14">
            <span className="text-[#1e3a8a] font-bold">Capaian Utama</span> Sekolah
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.label}
                className="bg-white/70 rounded-xl p-6 border border-[#0f172a]/5 shadow-xs"
              >
                <div className="font-serif-display text-3xl sm:text-4xl text-[#0f172a] mb-2">
                  {item.value}
                </div>
                <div className="text-sm text-[#0f172a]/80">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SAMBUTAN KEPALA SEKOLAH (#fafcff) */}
      <section className="bg-[#fafcff] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <p className="font-serif-display text-sm text-[#0f172a]/80 mb-3">
              Sambutan Kepala Sekolah
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl leading-[1.2] text-[#0f172a] mb-8">
              <span className="text-[#1e3a8a]">Pendidikan Berkarakter</span> dan Mandiri
            </h2>

            <div className="space-y-4 font-serif-display text-[15px] leading-[1.85] text-[#0f172a]/90">
              {PRINCIPAL_GREETING.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#0f172a]/10">
              <p className="font-bold text-sm text-[#0f172a] tracking-wide">
                {SCHOOL_INFO.principalName} <span className="mx-2 text-[#1e3a8a]">|</span>{' '}
                {SCHOOL_INFO.principalTitle}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative max-w-sm w-full">
              <div className="absolute -inset-3 rounded-2xl bg-[#facc15]/25 -z-10 translate-x-2 translate-y-2" />
              <img
                src={SCHOOL_INFO.images.principalPortrait}
                alt={SCHOOL_INFO.principalName}
                className="w-full rounded-xl shadow-lg object-cover aspect-[4/5] border border-[#0f172a]/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. EKOSISTEM DIGITAL SDK TETRALOGI (NEW POWER-UP PORTALS SHOWCASE) */}
      <section className="bg-[#0f172a] text-[#fafcff] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#facc15] font-semibold mb-2">
                Ekosistem Digital {SCHOOL_INFO.branding}
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl text-white">
                Portal Terpadu Guru, Orang Tua & LMS
              </h2>
            </div>
            <Link
              to="/masuk"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#facc15] text-[#0f172a] font-semibold text-sm hover:bg-[#eab308] transition-colors self-start"
            >
              Masuk ke Portal Sekarang
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl bg-white/5 border border-white/10 p-6 hover:border-[#facc15]/60 transition-colors">
              <div className="w-11 h-11 rounded-lg bg-[#facc15]/15 text-[#facc15] flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif-display text-xl text-white mb-2">Portal Guru & Staf</h3>
              <p className="text-sm text-white/75 leading-relaxed mb-4">
                Kelola kelas, modul pembelajaran LMS, penilaian tugas, absensi harian, pengisian Rapor Kurikulum Merdeka & 4 Pilar Karakter, serta publikasi berita dan verifikasi PPDB.
              </p>
              <Link
                to="/masuk?role=teacher"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#facc15] hover:underline"
              >
                Login Guru & Staf <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="rounded-xl bg-white/5 border border-white/10 p-6 hover:border-[#facc15]/60 transition-colors">
              <div className="w-11 h-11 rounded-lg bg-[#facc15]/15 text-[#facc15] flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-serif-display text-xl text-white mb-2">Portal Orang Tua</h3>
              <p className="text-sm text-white/75 leading-relaxed mb-4">
                Pantau kehadiran anak secara langsung, progres modul belajar, nilai tugas, Rapor Perkembangan & Karakter siap cetak, serta komunikasi resmi bersama Wali Kelas.
              </p>
              <Link
                to="/masuk?role=parent"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#facc15] hover:underline"
              >
                Login Orang Tua <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="rounded-xl bg-white/5 border border-white/10 p-6 hover:border-[#facc15]/60 transition-colors">
              <div className="w-11 h-11 rounded-lg bg-[#facc15]/15 text-[#facc15] flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="font-serif-display text-xl text-white mb-2">
                Learning Portal & LMS
              </h3>
              <p className="text-sm text-white/75 leading-relaxed mb-4">
                Akses materi pelajaran interaktif, kuis evaluasi mandiri dengan skor otomatis, pengumpulan tugas daring, dan pemantauan rapor perkembangan belajar murid.
              </p>
              <Link
                to="/masuk?role=student"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#facc15] hover:underline"
              >
                Masuk Ruang Belajar <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DINAMIKA SEKOLAH — AGENDA KEGIATAN TERKINI (#fafcff) */}
      <section className="bg-[#fafcff] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-serif-display text-sm text-[#0f172a]/75 mb-2">Dinamika Sekolah</p>
              <h2 className="font-serif-display text-3xl sm:text-5xl text-[#0f172a]">
                Agenda Kegiatan <span className="text-[#1e3a8a]">Terkini</span>
              </h2>
              <p className="font-serif-display text-sm text-[#0f172a]/75 mt-3">
                Dokumentasi kegiatan pembelajaran dan pengembangan bakat murid di lingkungan sekolah.
              </p>
            </div>
            <Link
              to="/berita-kegiatan"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1e3a8a] hover:underline shrink-0"
            >
              Lihat Semua Berita <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {news.map((post) => (
              <Link
                key={post.id}
                to={`/berita-kegiatan?artikel=${encodeURIComponent(post.slug)}`}
                className="group bg-white rounded-xl overflow-hidden border border-[#0f172a]/10 shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#e7e9ed]">
                  <img
                    src={post.imageUrl || SCHOOL_INFO.images.heroCourtyard}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#1e3a8a] font-semibold mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#1e3a8a]/10">
                      {post.category}
                    </span>
                    <span className="text-[#0f172a]/60 inline-flex items-center gap-1 font-normal">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.publishedAt}
                    </span>
                  </div>
                  <h3 className="font-serif-display text-base text-[#0f172a] group-hover:text-[#1e3a8a] leading-snug mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-[#0f172a]/70 line-clamp-3 mt-auto">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PPDB CALLOUT BAND */}
      <section className="bg-[#e7e9ed] py-16 px-4 sm:px-6 lg:px-8 border-t border-[#0f172a]/10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e3a8a] mb-2">
              Penerimaan Peserta Didik Baru (PPDB / SPMB)
            </p>
            <h2 className="font-serif-display text-2xl sm:text-4xl text-[#0f172a]">
              Bergabung Bersama Keluarga Besar SDK Karya Singaraja
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/ppdb"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#facc15] text-[#0f172a] font-semibold text-sm hover:bg-[#eab308] transition-colors shadow-sm"
            >
              <ClipboardCheck className="w-4 h-4" />
              Daftar PPDB Online
            </Link>
            <Link
              to="/kontak"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0f172a] text-white font-semibold text-sm hover:bg-[#1e293b] transition-colors"
            >
              <GraduationCap className="w-4 h-4" />
              Hubungi Panitia
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
