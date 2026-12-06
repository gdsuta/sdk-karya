import React, { createContext, useContext, useEffect, useState } from 'react';
import type { AuthUser, UserRole } from '../../shared/types';
import { api } from '../lib/api';

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (identifier: string, password: string) => Promise<AuthUser>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function getPortalRouteByRole(role: UserRole): string {
  switch (role) {
    case 'admin':
    case 'teacher':
    case 'staff':
      return '/portal/guru';
    case 'parent':
      return '/portal/orang-tua';
    case 'student':
      return '/portal/belajar';
    default:
      return '/';
  }
}

export function getRoleLabel(role: UserRole): string {
  switch (role) {
    case 'admin':
      return 'Kepala Sekolah / Admin';
    case 'teacher':
      return 'Guru / Wali Kelas';
    case 'staff':
      return 'Staf Tata Usaha';
    case 'parent':
      return 'Orang Tua Murid';
    case 'student':
      return 'Murid';
    default:
      return role;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    try {
      const res = await api.get<{ user: AuthUser | null }>('/api/auth/me');
      setUser(res.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refreshUser();
  }, []);

  const login = async (identifier: string, password: string) => {
    const res = await api.post<{ user: AuthUser }>('/api/auth/login', { identifier, password });
    setUser(res.user);
    return res.user;
  };

  const logout = async () => {
    await api.post('/api/auth/logout', {});
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
