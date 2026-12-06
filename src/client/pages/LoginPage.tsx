import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  KeyRound,
  Lock,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react';
import { getPortalRouteByRole, useAuth } from '../context/AuthContext';
import { SCHOOL_INFO } from '../data/schoolData';

const DEMO_ACCOUNTS = [
  {
    group: 'teacher',
    label: 'Guru / Wali Kelas 5A',
    name: 'I Made Surya Pratama, S.Pd',
    identifier: 'guru5a',
    badge: 'Guru & LMS',
  },
  {
    group: 'teacher',
    label: 'Kepala Sekolah / Admin',
    name: 'Putu Virma Andari Dewi, S.Pd',
    identifier: 'kepsek',
    badge: 'Admin',
  },
  {
    group: 'teacher',
    label: 'Staf Tata Usaha / SPMB',
    name: 'Ni Komang Ayu Lestari, S.E',
    identifier: 'stafftu',
    badge: 'Staf TU',
  },
  {
    group: 'parent',
    label: 'Orang Tua (2 Anak: 5A & 4A)',
    name: 'Bapak Gede Wijaya',
    identifier: 'ortu.wijaya',
    badge: 'Orang Tua',
  },
  {
    group: 'student',
    label: 'Murid Kelas 5A',
    name: 'Kadek Nadia Putri Wijaya',
    identifier: 'nadia5a',
    badge: 'Murid LMS',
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
    <div className="min-h-screen bg-[#0f172a] flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl w-full mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-[#facc15] mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda SDK Karya Singaraja
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 bg-white rounded-2xl overflow-hidden shadow-2xl">
          {/* Left Branding & Role Overview */}
          <div className="lg:col-span-5 bg-[#0f172a] text-white p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-[#facc15] text-[#0f172a] flex items-center justify-center">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-serif-display text-lg leading-tight">SDK KARYA SINGARAJA</div>
                  <div className="text-[11px] uppercase tracking-[0.15em] text-[#fae695]">
                    {SCHOOL_INFO.branding} Digital Portal
                  </div>
                </div>
              </div>

              <h1 className="font-serif-display text-2xl sm:text-3xl mb-3 leading-snug">
                Portal Terpadu Sekolah, Orang Tua & LMS
              </h1>
              <p className="text-sm text-white/75 leading-relaxed mb-8">
                Satu pintu aman untuk Guru & Staf, Orang Tua, dan Murid dalam mendukung pembelajaran Kurikulum Merdeka dan pemantauan Rapor Perkembangan Karakter.
              </p>

              <div className="space-y-3 text-xs text-white/85">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                  <ShieldCheck className="w-5 h-5 text-[#facc15] shrink-0" />
                  <span>
                    <strong>Guru & Staf:</strong> LMS, Nilai, Absensi, Rapor, CMS Berita & PPDB
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                  <Users className="w-5 h-5 text-[#facc15] shrink-0" />
                  <span>
                    <strong>Orang Tua:</strong> Pantau Nilai, Kehadiran, Rapor Cetak & Pesan Guru
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                  <BookOpen className="w-5 h-5 text-[#facc15] shrink-0" />
                  <span>
                    <strong>Murid (LMS):</strong> Modul Interaktif, Kuis Otomatis & Tugas Daring
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-white/10 text-xs text-[#facc15] font-medium">
              {SCHOOL_INFO.motto}
            </div>
          </div>

          {/* Right Form & Demo Quick-Login */}
          <div className="lg:col-span-7 p-8 sm:p-10">
            <h2 className="font-serif-display text-2xl text-[#0f172a] mb-1">Masuk ke Akun Anda</h2>
            <p className="text-sm text-[#0f172a]/65 mb-6">
              Gunakan email sekolah atau username resmi yang telah diberikan oleh Tata Usaha.
            </p>

            {/* Role Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { key: 'all', label: 'Semua Peran' },
                { key: 'teacher', label: 'Guru & Staf' },
                { key: 'parent', label: 'Orang Tua' },
                { key: 'student', label: 'Murid / LMS' },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setSelectedTab(t.key as typeof selectedTab)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    selectedTab === t.key
                      ? 'bg-[#1e3a8a] text-white'
                      : 'bg-[#e7e9ed] text-[#0f172a]/80 hover:bg-[#d6dae2]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {error && (
              <div className="mb-5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-[#0f172a]/75 mb-1.5">
                  Email atau Username
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#0f172a]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    required
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="Contoh: guru5a atau ortu.wijaya@gmail.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#0f172a]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-[#0f172a]/75 mb-1.5">
                  Kata Sandi
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#0f172a]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    required
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan kata sandi"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#0f172a]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg bg-[#facc15] text-[#0f172a] font-semibold text-sm hover:bg-[#eab308] disabled:opacity-60 transition-colors shadow-sm"
              >
                {loading ? 'Memverifikasi...' : 'Masuk ke Portal'}
              </button>
            </form>

            {/* Quick Demo Account Switcher */}
            <div className="mt-8 pt-6 border-t border-[#0f172a]/10">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#1e3a8a]">
                  <KeyRound className="w-3.5 h-3.5" /> Akun Demo Cepat (Password: Karya2026!)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
                    className="text-left p-3 rounded-xl border border-[#0f172a]/10 bg-[#fafcff] hover:border-[#1e3a8a] hover:bg-[#1e3a8a]/5 transition-all"
                  >
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="text-xs font-bold text-[#0f172a] truncate">{acc.label}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1e3a8a]/10 text-[#1e3a8a] font-semibold shrink-0">
                        {acc.badge}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#0f172a]/65 truncate">{acc.name}</div>
                    <div className="text-[10px] font-mono text-[#1e3a8a] mt-1">
                      user: {acc.identifier}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
