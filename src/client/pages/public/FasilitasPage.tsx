import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { FACILITIES } from '../../data/schoolData';

export function FasilitasPage() {
  return (
    <div className="bg-surface text-ink">
      {/* Editorial Header */}
      <section className="border-b border-hairline bg-surface-muted py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="sdk-eyebrow mb-2">03 / Sarana & Prasarana</p>
              <h1 className="font-serif-display text-4xl sm:text-5xl text-ink mb-4">
                Fasilitas <span className="italic text-secondary">Pembelajaran</span>
              </h1>
              <p className="text-base text-ink-muted leading-relaxed">
                Lingkungan belajar yang lengkap, bersih, aman, dan dilengkapi teknologi untuk mendukung perkembangan akademik serta ekstrakurikuler murid.
              </p>
            </div>
            <Link to="/kontak" className="sdk-btn-primary self-start">
              Jadwalkan Kunjungan <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 border border-hairline divide-y sm:divide-y-0 sm:divide-x divide-primary/15 bg-surface-card">
            <div className="p-6">
              <div className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-secondary mb-2">
                Laboratorium TIK
              </div>
              <div className="font-serif-display text-4xl text-ink">40 PC</div>
              <div className="text-xs text-ink-muted mt-1">1 Laboratorium Komputer Modern</div>
            </div>
            <div className="p-6">
              <div className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-secondary mb-2">
                Konektivitas
              </div>
              <div className="font-serif-display text-4xl text-ink">100%</div>
              <div className="text-xs text-ink-muted mt-1">Akses Wi-Fi Lingkungan Sekolah</div>
            </div>
            <div className="p-6">
              <div className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-secondary mb-2">
                Keamanan Kampus
              </div>
              <div className="font-serif-display text-4xl text-ink">24/7</div>
              <div className="text-xs text-ink-muted mt-1">Keamanan & Pantauan CCTV</div>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Architectural Facility Grid */}
      <section className="py-section px-4 sm:px-6 lg:px-8 border-b border-hairline">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10">
            <h2 className="font-serif-display text-3xl sm:text-4xl text-ink mb-3">
              Pusat Aktivitas Murid
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Seluruh fasilitas dirancang untuk menciptakan lingkungan sekolah yang aman, bersih, sehat, dan kondusif bagi pembelajaran berbasis karakter dan teknologi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-primary/15 border border-hairline">
            {FACILITIES.map((item, idx) => (
              <div key={item.title} className="bg-surface-card p-6 flex flex-col">
                <div className="aspect-[16/10] bg-surface-muted overflow-hidden border border-hairline mb-5">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-slow"
                  />
                </div>
                <div className="flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.14em] text-secondary mb-2">
                  <span>0{idx + 1}</span>
                  <span>{item.tag}</span>
                </div>
                <h3 className="font-serif-display text-2xl text-ink mb-2">{item.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Obsidian CTA */}
      <section className="bg-primary text-on-primary py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="sdk-eyebrow-dark mb-2">Kunjungan Kampus & SPMB</p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-white mb-4">
            Rasakan Langsung Suasana Sekolah Kami
          </h2>
          <p className="text-sm text-on-primary/70 mb-8 max-w-xl mx-auto">
            Jadwalkan kunjungan langsung bersama keluarga ke Jl. Kamboja No. 3A, Singaraja atau mulai pendaftaran PPDB Online sekarang.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/ppdb" className="sdk-btn-accent">
              Daftar PPDB Sekarang <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/kontak"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-sm border border-hairline-dark font-mono-meta text-xs uppercase tracking-[0.12em] text-on-primary hover:bg-white hover:text-ink transition-colors duration-fast"
            >
              Kontak Tata Usaha
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
