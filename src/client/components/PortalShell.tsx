import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Globe, LogOut, Menu, X } from 'lucide-react';
import { getRoleLabel, useAuth } from '../context/AuthContext';
import { ScrollToTopButton } from './ScrollToTopButton';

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
    <div className="min-h-screen bg-surface-portal text-ink flex">
      {/* Obsidian Architectural Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-sidebar bg-primary text-on-primary border-r border-hairline-dark flex flex-col transition-transform duration-base lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:translate-x-0 no-print ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 border-b border-hairline-dark flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-accent text-on-accent flex items-center justify-center font-serif-display font-bold text-sm shrink-0">
              SK
            </div>
            <div className="leading-tight">
              <div className="font-serif-display text-sm font-bold tracking-tight text-white uppercase">
                SDK Karya
              </div>
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-accent-soft">
                {portalTitle}
              </div>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Tutup menu"
            className="lg:hidden w-11 h-11 flex items-center justify-center border border-hairline-dark hover:bg-white/10 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Profile Strip */}
        {user && (
          <div className="p-4 border-b border-hairline-dark">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-secondary text-on-secondary font-mono-meta font-bold text-xs flex items-center justify-center shrink-0">
                {user.avatarInitials}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-white truncate">{user.fullName}</div>
                <div className="font-mono-meta text-[10px] uppercase tracking-[0.1em] text-accent-soft truncate">
                  {user.title || getRoleLabel(user.role)}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {tabs.map((tab, idx) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  onSelectTab(tab.id);
                  setSidebarOpen(false);
                }}
                className={`w-full min-h-[44px] flex items-center justify-between gap-2 px-3 py-2.5 rounded-sm text-xs font-medium transition-colors duration-fast ${
                  active
                    ? 'bg-accent text-on-accent font-semibold'
                    : 'text-on-primary/80 hover:bg-primary-hover hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono-meta text-[10px] opacity-65">0{idx + 1}</span>
                  {tab.icon}
                  <span className="truncate">{tab.label}</span>
                </span>
                {tab.badge && tab.badge > 0 ? (
                  <span
                    className={`px-1.5 py-0.5 font-mono-meta text-[10px] font-bold ${
                      active ? 'bg-primary text-accent' : 'bg-accent text-on-accent'
                    }`}
                  >
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="p-3 border-t border-hairline-dark space-y-1">
          <Link
            to="/"
            className="min-h-[44px] flex items-center gap-2.5 px-3 py-2.5 rounded-sm font-mono-meta text-[11px] uppercase tracking-[0.1em] text-on-primary/75 hover:bg-primary-hover hover:text-white transition-colors"
          >
            <Globe className="w-4 h-4" />
            Website Sekolah
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full min-h-[44px] flex items-center gap-2.5 px-3 py-2.5 rounded-sm font-mono-meta text-[11px] uppercase tracking-[0.1em] text-danger-soft hover:bg-danger/30 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Keluar Akun
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden no-print"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content Workspace */}
      <div className="flex-1 flex flex-col min-w-0 pt-[calc(4rem+env(safe-area-inset-top))] print:pt-0">
        <header className="fixed top-0 inset-x-0 lg:left-sidebar z-20 bg-surface-card/95 backdrop-blur-sm border-b border-hairline pt-[env(safe-area-inset-top)] no-print">
          <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Buka menu navigasi"
                className="lg:hidden w-11 h-11 flex items-center justify-center border border-hairline text-ink hover:bg-surface-muted shrink-0"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="font-serif-display text-lg sm:text-xl text-ink truncate">
                  {portalTitle}
                </h1>
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted hidden sm:block truncate">
                  {portalSubtitle}
                </p>
              </div>
            </div>
            {headerExtra && <div className="shrink-0">{headerExtra}</div>}
          </div>
        </header>

        <main className="flex-1 p-4 pb-20 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>

      <ScrollToTopButton />
    </div>
  );
}
