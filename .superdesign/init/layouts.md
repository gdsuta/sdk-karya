# Shared Layouts

## PublicLayout
- File: `src/client/components/PublicLayout.tsx`
- Description: Sticky deep-navy top navbar (`SDK KARYA SINGARAJA` crest + 6 nav items + `Masuk Portal` / `Portal Saya` CTA + mobile drawer), `<Outlet />` main body, and 3-column deep-navy footer (`Media Sosial`, `Navigasi Utama`, `Layanan Informasi`, bottom motto strip).

```tsx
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
    <div className="min-h-screen flex flex-col bg-surface text-ink">
      <header className="sticky top-0 z-50 bg-primary text-on-primary border-b border-white/10 shadow-sm no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-md bg-accent text-on-accent flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-fast">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="leading-tight">
              <div className="font-serif-display text-base sm:text-lg tracking-wide text-on-primary">
                SDK KARYA SINGARAJA
              </div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-accent-soft">
                Yayasan Insan Mandiri Denpasar
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `text-body-sm transition-colors duration-fast pb-1 ${
                    isActive
                      ? 'text-accent border-b-2 border-accent font-medium'
                      : 'text-on-primary/90 hover:text-accent'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {user ? (
              <Link
                to={getPortalRouteByRole(user.role)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-accent text-on-accent text-button-label hover:bg-accent-hover transition-colors duration-fast shadow-sm"
              >
                <LayoutDashboard className="w-4 h-4" />
                Portal Saya
              </Link>
            ) : (
              <Link
                to="/masuk"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-accent text-on-accent text-button-label hover:bg-accent-hover transition-colors duration-fast shadow-sm"
              >
                <LogIn className="w-4 h-4" />
                Masuk Portal
              </Link>
            )}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-primary text-on-primary pt-14 pb-8 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/15">
            <div>
              <div className="w-10 h-1 bg-[#facc15] mb-5" />
              <h3 className="font-serif-display text-2xl text-white mb-4">Media Sosial</h3>
              <p className="text-sm text-white/75 mb-5 leading-relaxed">
                {SCHOOL_INFO.branding} — “{SCHOOL_INFO.tagline}”. Terhubung bersama keluarga besar SDK Karya Singaraja.
              </p>
              <div className="flex items-center gap-3">
                {['FB', 'IG', 'TT', 'WA'].map((label) => (
                  <span key={label} className="w-10 h-10 rounded-full bg-white text-[#0f172a] font-bold text-xs flex items-center justify-center">{label}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#facc15] mb-4">Navigasi Utama</h4>
              <ul className="space-y-2.5 text-sm uppercase tracking-[0.1em]">
                <li>Beranda</li><li>Profil</li><li>Fasilitas</li><li>Berita Kegiatan</li><li>PPDB Online</li><li>Kontak</li><li className="text-[#facc15]">Portal Guru · Orang Tua · LMS</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#facc15] mb-4">Layanan Informasi</h4>
              <ul className="space-y-3 text-sm text-white/90">
                <li className="flex items-start gap-2.5"><Mail className="w-4 h-4 text-[#facc15]" />{SCHOOL_INFO.email}</li>
                <li className="flex items-start gap-2.5"><Phone className="w-4 h-4 text-[#facc15]" />{SCHOOL_INFO.phoneDisplay}</li>
                <li className="flex items-start gap-2.5"><MapPin className="w-4 h-4 text-[#facc15]" />{SCHOOL_INFO.address}</li>
                <li className="flex items-start gap-2.5"><Clock className="w-4 h-4 text-[#facc15]" />{SCHOOL_INFO.hours}</li>
              </ul>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p className="text-white/80">© 2026 {SCHOOL_INFO.name} — {SCHOOL_INFO.tagline}</p>
            <p className="text-[#facc15] font-medium tracking-wide">{SCHOOL_INFO.motto}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
```

## PortalShell
- File: `src/client/components/PortalShell.tsx`
- Description: Shared authenticated portal shell with collapsible 272px navy sidebar, user profile badge, tab navigation with badge counts, sticky 64px top bar with optional `headerExtra` slot (e.g. Parent child switcher), and main content workspace.

```tsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Globe, LogOut, Menu, X } from 'lucide-react';
import { getRoleLabel, useAuth } from '../context/AuthContext';

export interface PortalTab {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

interface PortalShellProps {
  portalTitle: string;
  portalSubtitle: string;
  tabs: PortalTab[];
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  headerExtra?: React.ReactNode;
  children: React.ReactNode;
}

export function PortalShell({
  portalTitle,
  portalSubtitle,
  tabs,
  activeTab,
  onSelectTab,
  headerExtra,
  children,
}: PortalShellProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/masuk', { replace: true });
  };

  return (
    <div className="min-h-screen bg-surface-portal flex">
      <aside className={`fixed inset-y-0 left-0 z-40 w-sidebar bg-primary text-on-primary flex flex-col transition-transform duration-base lg:static lg:translate-x-0 no-print ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-accent text-on-accent flex items-center justify-center shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="leading-tight">
              <div className="font-serif-display text-sm text-on-primary">SDK KARYA</div>
              <div className="text-[10px] uppercase tracking-[0.14em] text-accent-soft">{portalTitle}</div>
            </div>
          </Link>
          <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden p-1.5 rounded-lg hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        {user && (
          <div className="p-4 mx-3 mt-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#facc15] text-[#0f172a] font-bold text-sm flex items-center justify-center shrink-0">{user.avatarInitials}</div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-white truncate">{user.fullName}</div>
                <div className="text-[11px] text-[#fae695] truncate">{user.title || getRoleLabel(user.role)}</div>
              </div>
            </div>
          </div>
        )}

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto mt-2">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => { onSelectTab(tab.id); setSidebarOpen(false); }}
                className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg text-body-sm font-medium transition-colors duration-fast ${active ? 'bg-accent text-on-accent font-semibold shadow-xs' : 'text-on-primary/80 hover:bg-white/10 hover:text-on-primary'}`}
              >
                <span className="flex items-center gap-3 min-w-0">{tab.icon}<span className="truncate">{tab.label}</span></span>
                {tab.badge && tab.badge > 0 ? <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${active ? 'bg-[#0f172a] text-[#facc15]' : 'bg-[#facc15] text-[#0f172a]'}`}>{tab.badge}</span> : null}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-1">
          <Link to="/" className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"><Globe className="w-4 h-4" />Lihat Website Sekolah</Link>
          <button type="button" onClick={handleLogout} className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-red-300 hover:bg-red-500/15 transition-colors"><LogOut className="w-4 h-4" />Keluar Akun</button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button type="button" onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"><Menu className="w-5 h-5" /></button>
            <div className="min-w-0">
              <h1 className="font-serif-display text-lg sm:text-xl text-[#0f172a] truncate">{portalTitle}</h1>
              <p className="text-xs text-slate-500 hidden sm:block truncate">{portalSubtitle}</p>
            </div>
          </div>
          {headerExtra && <div className="shrink-0">{headerExtra}</div>}
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
```
