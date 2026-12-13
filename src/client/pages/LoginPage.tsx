import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, KeyRound, Lock, User } from 'lucide-react';
import { getPortalRouteByRole, useAuth } from '../context/AuthContext';
import { SCHOOL_INFO } from '../data/schoolData';

const DEMO_ACCOUNTS = [
  {
    group: 'teacher',
    label: 'Guru / Wali Kelas 5A',
    name: 'I Made Surya Pratama, S.Pd',
    identifier: 'guru5a',
    badge: 'GURU & LMS',
  },
  {
    group: 'teacher',
    label: 'Kepala Sekolah / Admin',
    name: 'Putu Virma Andari Dewi, S.Pd',
    identifier: 'kepsek',
    badge: 'ADMIN',
  },
  {
    group: 'teacher',
    label: 'Staf Tata Usaha / SPMB',
    name: 'Ni Komang Ayu Lestari, S.E',
    identifier: 'stafftu',
    badge: 'STAF TU',
  },
  {
    group: 'parent',
    label: 'Orang Tua (2 Anak: 5A & 4A)',
    name: 'Bapak Gede Wijaya',
    identifier: 'ortu.wijaya',
    badge: 'ORANG TUA',
  },
  {
    group: 'student',
    label: 'Murid Kelas 5A',
    name: 'Kadek Nadia Putri Wijaya',
    identifier: 'nadia5a',
    badge: 'MURID LMS',
  },
];

export function LoginPage() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') || 'all';
  const [selectedTab, setSelectedTab] = useState<'all' | 'teacher' | 'parent' | 'student'>(
    initialRole === 'teacher' || initialRole === 'parent' || initialRole === 'student'
      ? initialRole
      : 'all'
  );
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const submitLogin = async (idValue: string, passValue: string) => {
    setError('');
    setLoading(true);
    try {
      const loggedUser = await login(idValue, passValue);
      navigate(getPortalRouteByRole(loggedUser.role), { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal masuk ke portal.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitLogin(identifier, password);
  };

  const visibleDemos =
    selectedTab === 'all'
      ? DEMO_ACCOUNTS
      : DEMO_ACCOUNTS.filter((acc) => acc.group === selectedTab);

  return (
    <main className="min-h-screen bg-surface flex flex-col justify-center py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl w-full mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 min-h-[44px] font-mono-meta text-xs uppercase tracking-[0.12em] text-ink-muted hover:text-ink mb-3 transition-colors duration-fast"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-12 border border-hairline bg-surface-card relative">
          <span className="pointer-events-none absolute -top-px -left-px w-4 h-4 border-t-2 border-l-2 border-primary" />
          <span className="pointer-events-none absolute -top-px -right-px w-4 h-4 border-t-2 border-r-2 border-primary" />
          <span className="pointer-events-none absolute -bottom-px -left-px w-4 h-4 border-b-2 border-l-2 border-primary" />
          <span className="pointer-events-none absolute -bottom-px -right-px w-4 h-4 border-b-2 border-r-2 border-primary" />

          {/* Left Obsidian Editorial Column */}
          <div className="md:col-span-5 bg-primary text-on-primary p-7 sm:p-9 flex flex-col justify-between border-b md:border-b-0 md:border-r border-hairline-dark">
            <div>
              <div className="flex items-center gap-3 mb-7">
                <div className="w-10 h-10 bg-accent text-on-accent flex items-center justify-center font-serif-display font-bold text-base">
                  SK
                </div>
                <div>
                  <div className="font-serif-display text-base font-bold tracking-tight uppercase">
                    SDK Karya Singaraja
                  </div>
                  <div className="font-mono-meta text-[10px] uppercase tracking-[0.15em] text-accent-soft">
                    {SCHOOL_INFO.branding} Digital Portal
                  </div>
                </div>
              </div>

              <h1 className="font-serif-display text-3xl text-white mb-3 leading-tight">
                Gerbang Portal Sekolah & LMS
              </h1>
              <p className="text-sm text-on-primary/70 leading-relaxed mb-8">
                Akses terpadu untuk Guru & Staf, Orang Tua, dan Murid dalam pembelajaran Kurikulum Merdeka dan Rapor Perkembangan Karakter.
              </p>

              <div className="divide-y divide-white/15 border-y border-white/15 text-xs">
                <div className="py-3 flex items-start gap-3">
                  <span className="font-mono-meta text-accent-soft">01</span>
                  <span className="text-on-primary/85">
                    <strong className="text-white">Guru & Staf:</strong> LMS, Penilaian, Absensi, Rapor & CMS
                  </span>
                </div>
                <div className="py-3 flex items-start gap-3">
                  <span className="font-mono-meta text-accent-soft">02</span>
                  <span className="text-on-primary/85">
                    <strong className="text-white">Orang Tua:</strong> Progres Anak, Rapor Cetak PDF & Pesan Wali Kelas
                  </span>
                </div>
                <div className="py-3 flex items-start gap-3">
                  <span className="font-mono-meta text-accent-soft">03</span>
                  <span className="text-on-primary/85">
                    <strong className="text-white">Murid (LMS):</strong> Modul Materi, Kuis Otomatis & Tugas Daring
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-6 font-mono-meta text-[10px] uppercase tracking-[0.16em] text-accent-soft">
              {SCHOOL_INFO.motto}
            </div>
          </div>

          {/* Right Form & Demo Switcher */}
          <div className="md:col-span-7 p-7 sm:p-9">
            <h2 className="font-serif-display text-2xl sm:text-3xl text-ink mb-1">
              Masuk ke Akun Anda
            </h2>
            <p className="text-sm text-ink-muted mb-5">
              Gunakan email sekolah atau username resmi dari Tata Usaha.
            </p>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {[
                { key: 'all', label: 'Semua' },
                { key: 'teacher', label: 'Guru & Staf' },
                { key: 'parent', label: 'Orang Tua' },
                { key: 'student', label: 'Murid / LMS' },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setSelectedTab(t.key as typeof selectedTab)}
                  className={`px-3.5 min-h-[40px] rounded-sm font-mono-meta text-[11px] uppercase tracking-[0.1em] border transition-colors duration-fast ${
                    selectedTab === t.key
                      ? 'bg-primary text-on-primary border-primary font-semibold'
                      : 'bg-surface border-hairline text-ink-muted hover:text-ink'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {error && (
              <div className="mb-5 p-3.5 border border-danger bg-danger-soft text-sm text-danger-ink">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted mb-1.5">
                  Email atau Username
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    required
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="Username atau email sekolah"
                    className="w-full pl-10 pr-4 py-3 rounded-sm border border-hairline bg-surface text-base sm:text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted mb-1.5">
                  Kata Sandi
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    required
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan kata sandi"
                    className="w-full pl-10 pr-4 py-2.5 rounded-sm border border-hairline bg-surface text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full sdk-btn-primary disabled:opacity-60"
              >
                {loading ? 'Memverifikasi...' : 'Masuk ke Portal'}
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Demo Accounts */}
            <div className="mt-7 pt-6 border-t border-hairline">
              <div className="flex items-center gap-1.5 font-mono-meta text-[11px] uppercase tracking-[0.12em] text-secondary mb-3">
                <KeyRound className="w-3.5 h-3.5" /> Akun Demo Cepat · Sandi: Karya2026!
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-primary/15 border border-hairline">
                {visibleDemos.map((acc) => (
                  <button
                    key={acc.identifier}
                    type="button"
                    disabled={loading}
                    onClick={() => {
                      setIdentifier(acc.identifier);
                      setPassword('Karya2026!');
                      void submitLogin(acc.identifier, 'Karya2026!');
                    }}
                    className="text-left p-3 bg-surface-card hover:bg-surface-muted transition-colors duration-fast"
                  >
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="text-xs font-semibold text-ink truncate">{acc.label}</span>
                      <span className="font-mono-meta text-[9px] px-1.5 py-0.5 bg-secondary text-on-secondary shrink-0">
                        {acc.badge}
                      </span>
                    </div>
                    <div className="text-[11px] text-ink-muted truncate">{acc.name}</div>
                    <div className="font-mono-meta text-[10px] text-secondary mt-0.5">
                      user: {acc.identifier}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
