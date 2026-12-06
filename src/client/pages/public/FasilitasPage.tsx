import React from 'react';
import { Link } from 'react-router-dom';
import { Monitor, Shield, Wifi, ArrowRight } from 'lucide-react';
import { FACILITIES } from '../../data/schoolData';

export function FasilitasPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#e7e9ed] py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e3a8a] mb-3">
              Sarana Prasarana
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl text-[#0f172a] mb-5">
              <span className="text-[#1e3a8a]">Fasilitas</span> Pembelajaran
            </h1>
            <p className="text-base text-[#0f172a]/80 leading-relaxed mb-8">
              Menghadirkan lingkungan belajar yang lengkap, aman, dan dirancang khusus untuk mendukung perkembangan akademik serta ekstrakurikuler murid.
            </p>
            <Link
              to="/kontak"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#facc15] text-[#0f172a] font-semibold text-sm hover:bg-[#eab308] transition-colors"
            >
              Kontak Sekolah <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
            <div className="bg-white rounded-xl p-6 border border-[#0f172a]/10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#1e3a8a]/10 text-[#1e3a8a] flex items-center justify-center shrink-0">
                <Monitor className="w-6 h-6" />
              </div>
              <div>
                <div className="font-serif-display text-2xl font-bold text-[#0f172a]">1 Lab · 40 PC</div>
                <div className="text-xs text-[#0f172a]/70">Laboratorium Komputer Modern</div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 border border-[#0f172a]/10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#1e3a8a]/10 text-[#1e3a8a] flex items-center justify-center shrink-0">
                <Wifi className="w-6 h-6" />
              </div>
              <div>
                <div className="font-serif-display text-2xl font-bold text-[#0f172a]">100%</div>
                <div className="text-xs text-[#0f172a]/70">Akses Wi-Fi Lingkungan Sekolah</div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 border border-[#0f172a]/10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#1e3a8a]/10 text-[#1e3a8a] flex items-center justify-center shrink-0">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <div className="font-serif-display text-2xl font-bold text-[#0f172a]">24/7</div>
                <div className="text-xs text-[#0f172a]/70">Keamanan & Pantauan CCTV</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Cards */}
      <section className="bg-[#fafcff] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-12">
            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#0f172a] mb-4">
              Pusat Aktivitas Murid
            </h2>
            <p className="text-sm text-[#0f172a]/75 leading-relaxed">
              Sekolah menyediakan berbagai fasilitas yang mendukung kenyamanan dan kelancaran proses pembelajaran. Seluruh fasilitas ini diharapkan dapat menciptakan lingkungan sekolah yang aman, bersih, sehat, dan menyenangkan sehingga murid dapat belajar, berkembang, serta meraih prestasi secara optimal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FACILITIES.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl overflow-hidden border border-[#0f172a]/10 shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#e7e9ed] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="inline-block self-start px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#1e3a8a]/10 text-[#1e3a8a] mb-3">
                    {item.tag}
                  </span>
                  <h3 className="font-serif-display text-xl text-[#0f172a] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#0f172a]/75 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#0f172a] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif-display text-3xl sm:text-4xl mb-4">
            Rasakan Langsung Suasana Sekolah Kami
          </h2>
          <p className="text-sm text-white/75 mb-8">
            Jadwalkan kunjungan langsung ke lokasi sekolah bersama keluarga atau mulai pendaftaran PPDB Online SDK Karya Singaraja sekarang.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/ppdb"
              className="px-7 py-3.5 rounded-lg bg-[#facc15] text-[#0f172a] font-semibold text-sm hover:bg-[#eab308] transition-colors"
            >
              Daftar PPDB Sekarang
            </Link>
            <Link
              to="/kontak"
              className="px-7 py-3.5 rounded-lg border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              Jadwalkan Kunjungan
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
