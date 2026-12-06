import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PRINCIPAL_GREETING, SCHOOL_INFO } from '../../data/schoolData';
import { api } from '../../lib/api';
import type { NewsPostItem } from '../../../shared/types';

const SWISS_STATS = [
  { numeral: 'A', eyebrow: 'Akreditasi Resmi', label: 'Kualifikasi BAN-S/M Unggul' },
  { numeral: '04', eyebrow: 'Pilar Karakter', label: 'Program Unggulan SDK TETRALOGI' },
  { numeral: '40', eyebrow: 'Unit Komputer', label: 'Laboratorium TIK & Literasi Digital' },
  { numeral: '15', eyebrow: 'Ekstrakurikuler', label: 'Pengembangan Bakat & Minat Murid' },
];

const DIGITAL_PORTALS = [
  {
    index: '01',
    role: 'teacher',
    title: 'Portal Guru & Staf',
    tag: 'AKADEMIK · LMS · CMS',
    description:
      'Kelola kelas, terbitkan modul & kuis interaktif LMS, nilai tugas murid, catat absensi harian, susun Rapor Kurikulum Merdeka & 4 Pilar Karakter, serta kelola publikasi berita dan verifikasi PPDB.',
    cta: 'Masuk Portal Guru',
  },
  {
    index: '02',
    role: 'parent',
    title: 'Portal Orang Tua',
    tag: 'MULTI-ANAK · RAPOR · KOMUNIKASI',
    description:
      'Pantau kehadiran anak secara real-time, progres modul LMS, nilai tugas, Rapor Perkembangan & Karakter siap cetak PDF, dan kirim pesan resmi langsung ke Wali Kelas.',
    cta: 'Masuk Portal Orang Tua',
  },
  {
    index: '03',
    role: 'student',
    title: 'Learning Portal & LMS',
    tag: 'MODUL · KUIS OTOMATIS · TUGAS',
    description:
      'Ruang belajar digital terstruktur bagi murid kelas 1–6: baca materi pelajaran terformat rapi, kerjakan Kuis Evaluasi Mandiri berpenilaian otomatis, dan kumpulkan tugas daring.',
    cta: 'Masuk Ruang Belajar',
  },
];

export function HomePage() {
  const [news, setNews] = useState<NewsPostItem[]>([]);

  useEffect(() => {
    api
      .get<{ posts: NewsPostItem[] }>('/api/public/news')
      .then((res) => setNews(res.posts.slice(0, 4)))
      .catch(() => setNews([]));
  }, []);

  const marqueeItems = Array.from({ length: 8 }, () => 'DISIPLIN · JUJUR · TERAMPIL · MANDIRI');

  return (
    <div className="bg-surface text-ink">
      {/* 1. ASYMMETRIC ARCHITECTURAL EDITORIAL HERO */}
      <section className="border-b border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between border-l-2 border-primary pl-6 py-2">
            <div>
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-secondary mb-6 flex items-center gap-2">
                <span className="inline-block w-2 h-2 bg-secondary" />
                {SCHOOL_INFO.foundation}
              </p>
              <h1 className="font-serif-display text-5xl sm:text-6xl lg:text-[68px] leading-[1.02] tracking-[-0.025em] text-ink mb-6">
                SDK Karya
                <br />
                Singaraja
              </h1>
              <p className="text-base text-ink-muted leading-relaxed mb-8 max-w-md">
                Membina generasi murid yang unggul secara akademis, berintegritas moral, serta siap menghadapi tantangan masa depan melalui pendidikan berkarakter.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <Link to="/ppdb" className="sdk-btn-primary">
                  Daftar PPDB <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link to="/profil" className="sdk-btn-secondary">
                  Profil Sekolah
                </Link>
              </div>
              <div className="pt-4 border-t border-hairline flex items-center justify-between text-xs">
                <span className="font-mono-meta uppercase tracking-[0.12em] text-ink-muted">
                  Portal Digital Aktif
                </span>
                <Link
                  to="/masuk"
                  className="font-mono-meta uppercase tracking-[0.12em] font-semibold text-secondary hover:text-ink inline-flex items-center gap-1"
                >
                  Guru · Orang Tua · LMS <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Architectural Framed Photograph + Marquee */}
          <div className="lg:col-span-7 flex flex-col border border-hairline bg-surface-card p-2.5 relative">
            {/* Subtle L-shaped architectural corner ticks */}
            <span className="pointer-events-none absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-primary" />
            <span className="pointer-events-none absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-primary" />
            <span className="pointer-events-none absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-primary" />
            <span className="pointer-events-none absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-primary" />

            <div className="relative min-h-[320px] sm:min-h-[420px] flex-1 overflow-hidden bg-surface-muted group">
              <img
                src={SCHOOL_INFO.images.heroCourtyard}
                alt="Upacara Bendera SDK Karya Singaraja"
                className="absolute inset-0 w-full h-full object-cover grayscale-[18%] contrast-[1.04] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-slow"
              />
              <div className="absolute bottom-4 left-4 bg-primary/90 text-on-primary px-3.5 py-2 font-mono-meta text-[10px] uppercase tracking-[0.14em]">
                {SCHOOL_INFO.branding} · {SCHOOL_INFO.tagline}
              </div>
            </div>

            <div className="h-11 border-t border-hairline mt-2.5 flex items-center overflow-hidden bg-surface">
              <div className="animate-sdk-marquee gap-10 font-mono-meta text-[11px] uppercase tracking-[0.2em] text-ink">
                {marqueeItems.map((text, idx) => (
                  <span key={idx} className="whitespace-nowrap px-4">
                    {text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HAIRLINE-DIVIDED SWISS METRICS BAND */}
      <section className="border-b border-hairline bg-surface-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-primary/15 border-x border-hairline">
            {SWISS_STATS.map((item) => (
              <div key={item.eyebrow} className="p-8 flex flex-col justify-between">
                <div className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-secondary mb-6">
                  {item.eyebrow}
                </div>
                <div>
                  <div className="font-serif-display text-6xl lg:text-[68px] leading-none text-ink mb-3">
                    {item.numeral}
                  </div>
                  <div className="text-sm text-ink-muted">{item.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MAGAZINE-FEATURE SAMBUTAN KEPALA SEKOLAH */}
      <section className="border-b border-hairline bg-surface py-section px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-12 border-b border-hairline">
            <div>
              <p className="sdk-eyebrow mb-2">01 / Sambutan Kepala Sekolah</p>
              <h2 className="font-serif-display text-3xl sm:text-5xl text-ink leading-[1.12]">
                Pendidikan Berkarakter <span className="italic text-secondary">dan Mandiri</span>
              </h2>
            </div>
            <Link
              to="/profil"
              className="font-mono-meta text-xs uppercase tracking-[0.12em] text-ink hover:text-secondary inline-flex items-center gap-1.5"
            >
              Selengkapnya di Profil <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5 text-[15px] leading-[1.85] text-ink/85">
              <p className="editorial-drop-cap">{PRINCIPAL_GREETING[0]}</p>
              <p>{PRINCIPAL_GREETING[1]}</p>

              <blockquote className="my-8 py-5 px-6 border-l-2 border-secondary bg-surface-card border-y border-r border-hairline">
                <p className="font-serif-display text-xl sm:text-2xl text-ink italic leading-snug">
                  “Teknologi adalah sarana, sementara karakter adalah fondasi dalam mempersiapkan generasi masa depan.”
                </p>
              </blockquote>

              <p>{PRINCIPAL_GREETING[3]}</p>
              <p>{PRINCIPAL_GREETING[4]}</p>

              <div className="pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-serif-display text-lg font-bold text-ink">
                    {SCHOOL_INFO.principalName}
                  </div>
                  <div className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    {SCHOOL_INFO.principalTitle}
                  </div>
                </div>
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-secondary">
                  Singaraja, Bali
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-hairline bg-surface-card p-3">
                <img
                  src={SCHOOL_INFO.images.principalPortrait}
                  alt={SCHOOL_INFO.principalName}
                  className="w-full object-cover aspect-[4/5]"
                />
                <div className="pt-3 flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  <span>Fig. 01 — Kepala Sekolah</span>
                  <span>{SCHOOL_INFO.branding}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OBSIDIAN DIGITAL CAMPUS LAUNCHPAD (ZERO GENERIC ICON-CIRCLE CARDS) */}
      <section className="bg-primary text-on-primary py-section px-4 sm:px-6 lg:px-8 border-b border-hairline-dark">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-hairline-dark">
            <div>
              <p className="sdk-eyebrow-dark mb-3">02 / Ekosistem Digital {SCHOOL_INFO.branding}</p>
              <h2 className="font-serif-display text-3xl sm:text-5xl text-white leading-[1.12]">
                Portal Terpadu Guru, Orang Tua & LMS
              </h2>
            </div>
            <Link to="/masuk" className="sdk-btn-accent self-start">
              Buka Gerbang Portal <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="divide-y divide-white/15">
            {DIGITAL_PORTALS.map((portal) => (
              <Link
                key={portal.index}
                to={`/masuk?role=${portal.role}`}
                className="group py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center hover:bg-white/[0.03] px-2 transition-colors duration-fast"
              >
                <div className="lg:col-span-1 font-mono-meta text-sm text-accent-soft">
                  {portal.index}
                </div>
                <div className="lg:col-span-4">
                  <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-on-primary/55 mb-1 flex items-center gap-2">
                    <span className="inline-block w-1.5 h-1.5 bg-accent" />
                    {portal.tag}
                  </div>
                  <h3 className="font-serif-display text-2xl sm:text-3xl text-white group-hover:text-accent transition-colors duration-fast">
                    {portal.title}
                  </h3>
                </div>
                <p className="lg:col-span-5 text-sm text-on-primary/75 leading-relaxed">
                  {portal.description}
                </p>
                <div className="lg:col-span-2 flex lg:justify-end">
                  <span className="font-mono-meta text-xs uppercase tracking-[0.12em] text-accent inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform duration-fast">
                    {portal.cta} <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BROADSHEET 2-COLUMN NEWS JOURNAL (LIVE D1) */}
      <section className="bg-surface py-section px-4 sm:px-6 lg:px-8 border-b border-hairline">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-hairline">
            <div>
              <p className="sdk-eyebrow mb-2">03 / Dinamika Sekolah</p>
              <h2 className="font-serif-display text-3xl sm:text-5xl text-ink">
                Agenda & Liputan <span className="italic text-secondary">Terkini</span>
              </h2>
            </div>
            <Link
              to="/berita-kegiatan"
              className="font-mono-meta text-xs uppercase tracking-[0.12em] text-ink hover:text-secondary inline-flex items-center gap-1.5 shrink-0"
            >
              Arsip Berita Lengkap <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-primary/15 border border-hairline">
            {news.map((post) => (
              <Link
                key={post.id}
                to={`/berita-kegiatan?artikel=${encodeURIComponent(post.slug)}`}
                className="group bg-surface-card p-6 sm:p-8 flex flex-col justify-between hover:bg-surface transition-colors duration-fast"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface-muted mb-6 border border-hairline">
                    <img
                      src={post.imageUrl || SCHOOL_INFO.images.heroCourtyard}
                      alt={post.title}
                      className="w-full h-full object-cover grayscale-[12%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-slow"
                    />
                    <span className="absolute top-3 right-3 w-9 h-9 bg-primary text-on-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-fast">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="pt-3 border-t border-hairline flex items-center justify-between font-mono-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted mb-3">
                    <span className="text-secondary font-semibold">{post.category}</span>
                    <span>{post.publishedAt}</span>
                  </div>

                  <h3 className="font-serif-display text-xl sm:text-2xl text-ink group-hover:text-secondary leading-snug mb-3 transition-colors duration-fast">
                    {post.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-hairline font-mono-meta text-[11px] uppercase tracking-[0.12em] text-ink flex items-center justify-between">
                  <span>{post.authorName}</span>
                  <span className="inline-flex items-center gap-1 group-hover:text-secondary">
                    Baca Artikel <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CORNER-MARKED WARM STONE PPDB CALLOUT */}
      <section className="bg-surface-muted py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto border border-hairline bg-surface-card p-8 sm:p-12 relative">
          <span className="pointer-events-none absolute -top-px -left-px w-4 h-4 border-t-2 border-l-2 border-primary" />
          <span className="pointer-events-none absolute -top-px -right-px w-4 h-4 border-t-2 border-r-2 border-primary" />
          <span className="pointer-events-none absolute -bottom-px -left-px w-4 h-4 border-b-2 border-l-2 border-primary" />
          <span className="pointer-events-none absolute -bottom-px -right-px w-4 h-4 border-b-2 border-r-2 border-primary" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="sdk-eyebrow mb-2">04 / Penerimaan Murid Baru (SPMB / PPDB)</p>
              <h2 className="font-serif-display text-3xl sm:text-4xl text-ink leading-tight mb-3">
                Bergabung Bersama Keluarga Besar SDK Karya Singaraja
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed">
                Pendaftaran gelombang utama dibuka hingga 30 Juni. Proses pendaftaran online transparan dan terpantau langsung oleh Panitia SPMB.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link to="/ppdb" className="sdk-btn-accent">
                Daftar PPDB Online <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link to="/kontak" className="sdk-btn-secondary">
                Hubungi Panitia
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
