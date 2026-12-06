import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CHARACTER_PILLARS, SCHOOL_INFO, SCHOOL_MISSIONS } from '../../data/schoolData';

export function ProfilPage() {
  return (
    <div className="bg-surface text-ink">
      {/* Split Editorial Hero */}
      <section className="border-b border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 border border-hairline bg-surface-card p-3">
            <img
              src={SCHOOL_INFO.images.profilHero}
              alt="Murid SDK Karya Singaraja"
              className="w-full object-cover aspect-[4/3]"
            />
          </div>
          <div className="lg:col-span-6 border-l-2 border-primary pl-6">
            <p className="sdk-eyebrow mb-3">02 / Profil Institusi</p>
            <h1 className="font-serif-display text-4xl sm:text-5xl text-ink leading-[1.1] mb-6">
              Pendidikan Berkarakter, <span className="italic text-secondary">Unggul dalam Teknologi</span>
            </h1>
            <p className="text-base text-ink-muted leading-relaxed mb-8">
              Membentuk generasi berkarakter, kreatif, dan berprestasi dengan memadukan pendidikan Katolik berkualitas dan pemanfaatan teknologi dalam pembelajaran.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/fasilitas-sekolah" className="sdk-btn-primary">
                Pelajari Fasilitas <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link to="/masuk" className="sdk-btn-secondary">
                Akses Portal LMS
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SDK TETRALOGI Branding */}
      <section className="bg-surface-muted border-b border-hairline py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <p className="sdk-eyebrow mb-2">Branding & Identitas</p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-ink mb-6">
            “{SCHOOL_INFO.branding}” — {SCHOOL_INFO.tagline}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-ink/85 leading-relaxed">
            <p>
              Nilai <strong className="text-ink">Terdepan dalam Karakter</strong> diwujudkan melalui pembiasaan budaya positif, penguatan nilai-nilai keimanan, kedisiplinan, kejujuran, tanggung jawab, kepedulian, dan semangat gotong royong dalam kehidupan sehari-hari di lingkungan sekolah.
            </p>
            <p>
              Nilai <strong className="text-ink">Termapan dalam Teknologi</strong> diwujudkan melalui pemanfaatan teknologi digital dalam pembelajaran (LMS), pengembangan kompetensi guru, literasi digital murid di Lab Komputer 40 unit, serta layanan sekolah yang transparan.
            </p>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="bg-surface border-b border-hairline py-section px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="border border-hairline bg-primary text-on-primary p-8 sm:p-12 mb-12">
            <div className="sdk-eyebrow-dark mb-3">Visi Sekolah</div>
            <p className="font-serif-display text-2xl sm:text-4xl italic leading-snug text-white">
              “Berkualitas dalam mengembangkan insan yang cerdas, mandiri dan berkarakter”
            </p>
          </div>

          <div className="pb-4 mb-6 border-b border-hairline flex items-end justify-between">
            <h3 className="font-serif-display text-2xl sm:text-3xl text-ink">Tujuh Misi Sekolah</h3>
            <span className="font-mono-meta text-xs uppercase tracking-[0.14em] text-ink-muted">
              01 — 07
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-primary/15 border border-hairline">
            {SCHOOL_MISSIONS.map((mission, idx) => (
              <div key={idx} className="bg-surface-card p-6 flex items-start gap-4">
                <span className="font-mono-meta text-xs font-bold text-secondary shrink-0 mt-0.5">
                  0{idx + 1}
                </span>
                <span className="text-sm text-ink/90 leading-relaxed">{mission}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Pilar Karakter */}
      <section className="bg-primary text-on-primary py-section px-4 sm:px-6 lg:px-8 border-b border-hairline-dark">
        <div className="max-w-7xl mx-auto">
          <div className="pb-8 mb-10 border-b border-hairline-dark flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="sdk-eyebrow-dark mb-2">Pilar Utama</p>
              <h2 className="font-serif-display text-3xl sm:text-5xl text-white">
                Empat Nilai Karakter Siswa
              </h2>
            </div>
            <p className="text-sm text-on-primary/70 max-w-md">
              Landasan moral yang ditanamkan setiap hari dan dievaluasi secara transparan pada Rapor Perkembangan Karakter.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-hairline-dark divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {CHARACTER_PILLARS.map((pillar) => (
              <div key={pillar.code} className="p-7 flex flex-col justify-between">
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-accent-soft mb-6">
                  {pillar.code}
                </span>
                <div>
                  <h3 className="font-serif-display text-3xl text-white mb-3">{pillar.name}</h3>
                  <p className="text-sm text-on-primary/75 leading-relaxed">{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tenaga Pendidik & Kurikulum */}
      <section className="bg-surface py-section px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 border border-hairline bg-surface-card p-3">
              <img
                src={SCHOOL_INFO.images.profilTeachers}
                alt="Tenaga Pendidik SDK Karya Singaraja"
                className="w-full object-cover aspect-[3/2]"
              />
            </div>
            <div className="lg:col-span-6">
              <p className="sdk-eyebrow mb-2">Tenaga Pendidik & Kependidikan</p>
              <h2 className="font-serif-display text-3xl text-ink mb-4">
                Profesional, Kolaboratif, dan Berkomitmen
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed mb-6">
                Didukung oleh <strong className="text-ink">22 tenaga pendidik</strong> (2 Magister/S2 dan 20 Sarjana/S1) serta <strong className="text-ink">8 tenaga kependidikan</strong> untuk mendampingi tumbuh kembang setiap murid.
              </p>
              <div className="grid grid-cols-3 border border-hairline divide-x divide-primary/15 bg-surface-card">
                <div className="p-4">
                  <div className="font-serif-display text-3xl text-ink">22</div>
                  <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted mt-1">
                    Pendidik
                  </div>
                </div>
                <div className="p-4">
                  <div className="font-serif-display text-2xl text-secondary">2 S2 · 20 S1</div>
                  <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted mt-1">
                    Kualifikasi
                  </div>
                </div>
                <div className="p-4">
                  <div className="font-serif-display text-3xl text-ink">08</div>
                  <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted mt-1">
                    Staf TU
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-12 border-t border-hairline">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <p className="sdk-eyebrow mb-2">Kurikulum & Pembelajaran</p>
              <h2 className="font-serif-display text-3xl text-ink mb-4">
                Kurikulum Merdeka, Karakter & Kearifan Lokal Bali
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed mb-6">
                SDK Karya Singaraja menerapkan <strong className="text-ink">Kurikulum Merdeka</strong> yang kontekstual, dipadukan dengan penguatan 4 pilar karakter, literasi digital di LMS, serta muatan lokal Bahasa & Budaya Bali.
              </p>
              <div className="border-l-2 border-secondary bg-surface-card border-y border-r border-hairline p-4 text-xs text-ink">
                Terakreditasi <strong>A (BAN-S/M)</strong> · 4 Program Unggulan · 15 Ekstrakurikuler Pengembangan Bakat.
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2 border border-hairline bg-surface-card p-3">
              <img
                src={SCHOOL_INFO.images.profilCurriculum}
                alt="Pembelajaran SDK Karya Singaraja"
                className="w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
