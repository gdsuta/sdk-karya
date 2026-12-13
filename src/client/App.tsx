import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, getPortalRouteByRole, useAuth } from './context/AuthContext';
import { PublicLayout } from './components/PublicLayout';
import { HomePage } from './pages/public/HomePage';
import { ProfilPage } from './pages/public/ProfilPage';
import { FasilitasPage } from './pages/public/FasilitasPage';
import { BeritaPage } from './pages/public/BeritaPage';
import { PpdbPage } from './pages/public/PpdbPage';
import { KontakPage } from './pages/public/KontakPage';
import { LoginPage } from './pages/LoginPage';
import { TeacherStaffPortal } from './pages/portal/TeacherStaffPortal';
import { ParentPortal } from './pages/portal/ParentPortal';
import { StudentLmsPortal } from './pages/portal/StudentLmsPortal';
import type { UserRole } from '../shared/types';

function ProtectedRoute({
  allowedRoles,
  children,
}: {
  allowedRoles: UserRole[];
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-portal text-sm text-ink-muted">
        Memuat portal SDK Karya Singaraja...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/masuk" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={getPortalRouteByRole(user.role)} replace />;
  }

  return <>{children}</>;
}

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Cloned & Upgraded School Website */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/profil" element={<ProfilPage />} />
            <Route path="/fasilitas-sekolah" element={<FasilitasPage />} />
            <Route path="/berita-kegiatan" element={<BeritaPage />} />
            <Route path="/ppdb" element={<PpdbPage />} />
            <Route path="/kontak" element={<KontakPage />} />
          </Route>

          {/* Unified Login */}
          <Route path="/masuk" element={<LoginPage />} />

          {/* Role-Protected Portals */}
          <Route
            path="/portal/guru"
            element={
              <ProtectedRoute allowedRoles={['admin', 'teacher', 'staff']}>
                <TeacherStaffPortal />
              </ProtectedRoute>
            }
          />
          <Route
            path="/portal/orang-tua"
            element={
              <ProtectedRoute allowedRoles={['parent']}>
                <ParentPortal />
              </ProtectedRoute>
            }
          />
          <Route
            path="/portal/belajar"
            element={
              <ProtectedRoute allowedRoles={['student']}>
                <StudentLmsPortal />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
