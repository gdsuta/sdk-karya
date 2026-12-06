import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { ArrowUpRight, LayoutDashboard, LogIn, Menu, X } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { getPortalRouteByRole, useAuth } from '../context/AuthContext';

const NAV_ITEMS = [
  { num: '01', to: '/', label: 'Beranda', end: true },
  { num: '02', to: '/profil', label: 'Profil' },
  { num: '03', to: '/fasilitas-sekolah', label: 'Fasilitas' },
  { num: '04', to: '/berita-kegiatan', label: 'Berita' },
  { num: '05', to: '/ppdb', label: 'PPDB' },
  { num: '06', to: '/kontak', label: 'Kontak' },
];

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-surface text-ink">
      {/* Architectural Swiss Editorial Header */}
      <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-xs border-b border-hairline no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3.5 group shrink-0">
            <div className="w-10 h-10 bg-primary text-on-primary flex items-center justify-center font-serif-display font-bold text-base tracking-tight group-hover:bg-accent group-hover:text-on-accent transition-colors duration-fast">
              SK
            </div>
            <div className="leading-tight">
              <div className="font-serif-display text-base sm:text-lg font-bold tracking-tight text-ink uppercase">
                SDK Karya Singaraja
              </div>
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Yayasan Insan Mandiri Denpasar
              </div>
            </div>
          </Link>

          {/* Numbered Mono Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `font-mono-meta text-[11px] uppercase tracking-[0.12em] py-1 transition-colors duration-fast ${
                    isActive
                      ? 'text-ink font-semibold border-b-2 border-primary'
                      : 'text-ink-muted hover:text-ink'
                  }`
                }
              >
                <span className="text-secondary/70 mr-1">{item.num}.</span>
                {item.label}
              </NavLink>
            ))}

            {user ? (
              <Link
                to={getPortalRouteByRole(user.role)}
                className="ml-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-primary text-on-primary font-mono-meta text-[11px] uppercase tracking-[0.12em] font-semibold hover:bg-accent hover:text-on-accent transition-colors duration-fast"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                Portal Saya
              </Link>
            ) : (
              <Link
                to="/masuk"
                className="ml-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-primary text-on-primary font-mono-meta text-[11px] uppercase tracking-[0.12em] font-semibold hover:bg-accent hover:text-on-accent transition-colors duration-fast"
              >
                <LogIn className="w-3.5 h-3.5" />
                Masuk Portal
              </Link>
            )}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 border border-hairline text-ink hover:bg-primary hover:text-on-primary transition-colors duration-fast"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-surface border-t border-hairline px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-3 border-b border-hairline font-mono-meta text-xs uppercase tracking-[0.12em] ${
                    isActive ? 'text-ink font-semibold bg-surface-muted' : 'text-ink-muted'
                  }`
                }
              >
                <span>
                  {item.num}. {item.label}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </NavLink>
            ))}
            <div className="pt-3">
              {user ? (
                <Link
                  to={getPortalRouteByRole(user.role)}
                  onClick={() => setMobileOpen(false)}
                  className="w-full sdk-btn-primary"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Buka Portal ({user.fullName})
                </Link>
              ) : (
                <Link
                  to="/masuk"
                  onClick={() => setMobileOpen(false)}
                  className="w-full sdk-btn-primary"
                >
                  <LogIn className="w-4 h-4" />
                  Masuk Portal Guru / Ortu / LMS
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Obsidian Architectural Footer */}
      <footer className="bg-primary text-on-primary border-t border-hairline-dark no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 border-b border-hairline-dark">
            {/* Brand Statement */}
            <div className="md:col-span-5 py-12 md:pr-10 md:border-r border-hairline-dark">
              <div className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-accent-soft mb-4">
                {SCHOOL_INFO.branding} · Buleleng, Bali
              </div>
              <h3 className="font-serif-display text-3xl text-white mb-4 leading-tight">
                {SCHOOL_INFO.name}
              </h3>
              <p className="text-sm text-on-primary/70 leading-relaxed max-w-sm mb-6">
                “{SCHOOL_INFO.tagline}.” Menghadirkan pendidikan Katolik holistik berbasis Kurikulum Merdeka dan ekosistem belajar digital.
              </p>
              <div className="flex items-center gap-2">
                {[
                  { label: 'FB', href: SCHOOL_INFO.socials.facebook, title: 'Facebook SDK Karya' },
                  { label: 'IG', href: SCHOOL_INFO.socials.instagram, title: 'Instagram SDK Karya' },
                  { label: 'TT', href: SCHOOL_INFO.socials.tiktok, title: 'TikTok SDK Karya' },
                  { label: 'WA', href: SCHOOL_INFO.socials.whatsapp, title: 'WhatsApp SDK Karya' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    title={s.title}
                    className="w-9 h-9 border border-hairline-dark font-mono-meta text-[11px] font-semibold flex items-center justify-center text-on-primary hover:bg-accent hover:text-on-accent hover:border-accent transition-colors duration-fast"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Navigasi */}
            <div className="md:col-span-3 py-12 md:px-8 md:border-r border-hairline-dark">
              <div className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-accent-soft mb-5">
                01 / Navigasi Utama
              </div>
              <ul className="space-y-3 font-mono-meta text-xs uppercase tracking-[0.1em]">
                {[
                  { to: '/', label: 'Beranda' },
                  { to: '/profil', label: 'Profil Sekolah' },
                  { to: '/fasilitas-sekolah', label: 'Fasilitas' },
                  { to: '/berita-kegiatan', label: 'Berita & Kegiatan' },
                  { to: '/ppdb', label: 'PPDB Online' },
                  { to: '/kontak', label: 'Kontak & Lokasi' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-on-primary/80 hover:text-accent transition-colors duration-fast"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-2 border-t border-hairline-dark">
                  <Link
                    to="/masuk"
                    className="text-accent hover:underline inline-flex items-center gap-1"
                  >
                    Portal Guru · Ortu · LMS <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Layanan Informasi */}
            <div className="md:col-span-4 py-12 md:pl-8">
              <div className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-accent-soft mb-5">
                02 / Layanan Informasi
              </div>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-on-primary/50">
                    Alamat Kampus
                  </dt>
                  <dd className="text-on-primary/90 mt-0.5">{SCHOOL_INFO.address}</dd>
                </div>
                <div>
                  <dt className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-on-primary/50">
                    Email & WhatsApp Tata Usaha
                  </dt>
                  <dd className="text-on-primary/90 mt-0.5 space-y-1">
                    <div>
                      <a href={`mailto:${SCHOOL_INFO.email}`} className="hover:text-accent">
                        {SCHOOL_INFO.email}
                      </a>
                    </div>
                    <div>
                      <a
                        href={SCHOOL_INFO.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-accent"
                      >
                        {SCHOOL_INFO.phoneDisplay}
                      </a>
                    </div>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-on-primary/50">
                    Jam Operasional
                  </dt>
                  <dd className="text-on-primary/90 mt-0.5">{SCHOOL_INFO.hours}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-meta text-[11px] uppercase tracking-[0.12em]">
            <p className="text-on-primary/65">© 2026 {SCHOOL_INFO.name} — {SCHOOL_INFO.foundation}</p>
            <p className="text-accent-soft">{SCHOOL_INFO.motto}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
