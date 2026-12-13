import React, { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, LayoutDashboard, LogIn, Menu, X } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { getPortalRouteByRole, useAuth } from '../context/AuthContext';
import { ScrollToTopButton } from './ScrollToTopButton';

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: SCHOOL_INFO.socials.facebook,
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V22h3.3z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: SCHOOL_INFO.socials.instagram,
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4a3.9 3.9 0 0 1-1.4-.9 3.9 3.9 0 0 1-.9-1.4c-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.6-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.3-.1 1.6-.1 4.9-.1zM12 0C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.1.6c-.8.3-1.5.7-2.2 1.4A6 6 0 0 0 .6 4.1C.3 4.9.1 5.8.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.2 2.2.6 3 .3.8.7 1.5 1.4 2.2.7.7 1.3 1.1 2.2 1.4.8.3 1.7.5 3 .6 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.3-.1 2.2-.2 3-.6.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.3 1.4-2.2.3-.8.5-1.7.6-3 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.3-.2-2.2-.6-3a6 6 0 0 0-1.4-2.2A6 6 0 0 0 19.9.6c-.8-.3-1.7-.5-3-.6C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: SCHOOL_INFO.socials.tiktok,
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.7V1.5h-3.5v14.2a2.9 2.9 0 1 1-2.1-2.8V9.3a6.5 6.5 0 1 0 5.6 6.4V8.5a8.3 8.3 0 0 0 4.8 1.5V6.7h-1z" />
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    href: SCHOOL_INFO.socials.whatsapp,
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.14.11-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.03-2.48c.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.34.07.12.07.72-.17 1.4z" />
      </svg>
    ),
  },
];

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
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-ink">
      {/* Fixed Architectural Swiss Editorial Header (always pinned on desktop & mobile) */}
      <header
        className={`fixed top-0 inset-x-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-hairline pt-[env(safe-area-inset-top)] transition-shadow duration-fast no-print ${
          scrolled ? 'shadow-sm' : ''
        }`}
      >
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

          {/* Mobile Menu Toggle (>= 44x44px touch target) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-11 h-11 flex items-center justify-center border border-hairline text-ink hover:bg-primary hover:text-on-primary transition-colors duration-fast shrink-0"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-surface border-t border-hairline px-4 py-4 space-y-1 max-h-[calc(100dvh-5rem)] overflow-y-auto shadow-md">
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

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/35 lg:hidden no-print"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <main className="flex-1 pt-[calc(5rem+env(safe-area-inset-top))] print:pt-0">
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
              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    title={s.name}
                    aria-label={s.name}
                    className="w-11 h-11 rounded-full border border-hairline-dark bg-white/5 flex items-center justify-center text-on-primary hover:bg-accent hover:text-on-accent hover:border-accent transition-colors duration-fast"
                  >
                    {s.icon}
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

          <div className="pt-6 pb-20 sm:pb-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-meta text-[11px] uppercase tracking-[0.12em]">
            <p className="text-on-primary/65 text-center sm:text-left">
              © 2026 {SCHOOL_INFO.name} — {SCHOOL_INFO.foundation}
            </p>
            <p className="text-accent-soft text-center sm:text-right">{SCHOOL_INFO.motto}</p>
          </div>
        </div>
      </footer>

      <ScrollToTopButton />
    </div>
  );
}
