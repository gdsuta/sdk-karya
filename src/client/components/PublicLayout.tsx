import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  GraduationCap,
  LogIn,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Clock,
  LayoutDashboard,
} from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { getPortalRouteByRole, useAuth } from '../context/AuthContext';

const NAV_ITEMS = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/profil', label: 'Profil Sekolah' },
  { to: '/fasilitas-sekolah', label: 'Fasilitas Sekolah' },
  { to: '/berita-kegiatan', label: 'Berita & Kegiatan' },
  { to: '/ppdb', label: 'PPDB' },
  { to: '/kontak', label: 'Kontak & Lokasi' },
];

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-[#fafcff] text-[#0f172a]">
      {/* Header matching #0f172a deep navy bar */}
      <header className="sticky top-0 z-50 bg-[#0f172a] text-[#fafcff] border-b border-white/10 shadow-sm no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-lg bg-[#facc15] text-[#0f172a] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="leading-tight">
              <div className="font-serif-display text-base sm:text-lg tracking-wide text-white">
                SDK KARYA SINGARAJA
              </div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-[#fae695]">
                Yayasan Insan Mandiri Denpasar
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `text-sm transition-colors pb-1 ${
                    isActive
                      ? 'text-[#facc15] border-b-2 border-[#facc15] font-medium'
                      : 'text-[#fafcff]/90 hover:text-[#facc15]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {user ? (
              <Link
                to={getPortalRouteByRole(user.role)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#facc15] text-[#0f172a] font-semibold text-sm hover:bg-[#eab308] transition-colors shadow-sm"
              >
                <LayoutDashboard className="w-4 h-4" />
                Portal Saya
              </Link>
            ) : (
              <Link
                to="/masuk"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#facc15] text-[#0f172a] font-semibold text-sm hover:bg-[#eab308] transition-colors shadow-sm"
              >
                <LogIn className="w-4 h-4" />
                Masuk Portal
              </Link>
            )}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#0f172a] border-t border-white/10 px-4 py-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-lg text-sm ${
                    isActive
                      ? 'bg-white/10 text-[#facc15] font-medium'
                      : 'text-white/90 hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2 border-t border-white/10">
              {user ? (
                <Link
                  to={getPortalRouteByRole(user.role)}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-[#facc15] text-[#0f172a] font-semibold text-sm"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Buka Portal ({user.fullName})
                </Link>
              ) : (
                <Link
                  to="/masuk"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-[#facc15] text-[#0f172a] font-semibold text-sm"
                >
                  <LogIn className="w-4 h-4" />
                  Masuk Portal Guru / Orang Tua / LMS
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer matching #0f172a with gold accent bar */}
      <footer className="bg-[#0f172a] text-[#fafcff] pt-14 pb-8 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/15">
            {/* Column 1: Media Sosial & Branding */}
            <div>
              <div className="w-10 h-1 bg-[#facc15] mb-5" />
              <h3 className="font-serif-display text-2xl text-white mb-4">Media Sosial</h3>
              <p className="text-sm text-white/75 mb-5 leading-relaxed">
                {SCHOOL_INFO.branding} — “{SCHOOL_INFO.tagline}”. Terhubung bersama keluarga besar SDK Karya Singaraja.
              </p>
              <div className="flex items-center gap-3">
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
                    className="w-10 h-10 rounded-full bg-white text-[#0f172a] font-bold text-xs flex items-center justify-center hover:bg-[#facc15] transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Navigasi Utama (now fully clickable!) */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#facc15] mb-4">
                Navigasi Utama
              </h4>
              <ul className="space-y-2.5 text-sm uppercase tracking-[0.1em]">
                <li>
                  <Link to="/" className="text-white/85 hover:text-[#facc15] transition-colors">
                    Beranda
                  </Link>
                </li>
                <li>
                  <Link to="/profil" className="text-white/85 hover:text-[#facc15] transition-colors">
                    Profil
                  </Link>
                </li>
                <li>
                  <Link
                    to="/fasilitas-sekolah"
                    className="text-white/85 hover:text-[#facc15] transition-colors"
                  >
                    Fasilitas
                  </Link>
                </li>
                <li>
                  <Link
                    to="/berita-kegiatan"
                    className="text-white/85 hover:text-[#facc15] transition-colors"
                  >
                    Berita Kegiatan
                  </Link>
                </li>
                <li>
                  <Link to="/ppdb" className="text-white/85 hover:text-[#facc15] transition-colors">
                    PPDB Online
                  </Link>
                </li>
                <li>
                  <Link to="/kontak" className="text-white/85 hover:text-[#facc15] transition-colors">
                    Kontak
                  </Link>
                </li>
                <li>
                  <Link to="/masuk" className="text-[#facc15] hover:underline transition-colors">
                    Portal Guru · Orang Tua · LMS
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Layanan Informasi */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#facc15] mb-4">
                Layanan Informasi
              </h4>
              <ul className="space-y-3 text-sm text-white/90">
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#facc15] mt-0.5 shrink-0" />
                  <a href={`mailto:${SCHOOL_INFO.email}`} className="hover:text-[#facc15]">
                    {SCHOOL_INFO.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#facc15] mt-0.5 shrink-0" />
                  <a href={SCHOOL_INFO.whatsappUrl} target="_blank" rel="noreferrer" className="hover:text-[#facc15]">
                    {SCHOOL_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#facc15] mt-0.5 shrink-0" />
                  <span>{SCHOOL_INFO.address}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#facc15] mt-0.5 shrink-0" />
                  <span>{SCHOOL_INFO.hours}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p className="text-white/80">
              © 2026 {SCHOOL_INFO.name} — {SCHOOL_INFO.tagline}
            </p>
            <p className="text-[#facc15] font-medium tracking-wide">{SCHOOL_INFO.motto}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
