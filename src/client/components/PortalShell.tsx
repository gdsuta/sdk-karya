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
    <div className="min-h-screen bg-[#f1f5f9] flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-68 bg-[#0f172a] text-white flex flex-col transition-transform lg:static lg:translate-x-0 no-print ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#facc15] text-[#0f172a] flex items-center justify-center shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="leading-tight">
              <div className="font-serif-display text-sm text-white">SDK KARYA</div>
              <div className="text-[10px] uppercase tracking-[0.14em] text-[#fae695]">
                {portalTitle}
              </div>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Profile Badge */}
        {user && (
          <div className="p-4 mx-3 mt-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#facc15] text-[#0f172a] font-bold text-sm flex items-center justify-center shrink-0">
                {user.avatarInitials}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-white truncate">{user.fullName}</div>
                <div className="text-[11px] text-[#fae695] truncate">
                  {user.title || getRoleLabel(user.role)}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Nav Tabs */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto mt-2">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  onSelectTab(tab.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#facc15] text-[#0f172a] font-semibold shadow-xs'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  {tab.icon}
                  <span className="truncate">{tab.label}</span>
                </span>
                {tab.badge && tab.badge > 0 ? (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      active ? 'bg-[#0f172a] text-[#facc15]' : 'bg-[#facc15] text-[#0f172a]'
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
        <div className="p-3 border-t border-white/10 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Globe className="w-4 h-4" />
            Lihat Website Sekolah
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-red-300 hover:bg-red-500/15 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Keluar Akun
          </button>
        </div>
      </aside>

      {/* Backdrop for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden no-print"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-serif-display text-lg sm:text-xl text-[#0f172a] truncate">
                {portalTitle}
              </h1>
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
