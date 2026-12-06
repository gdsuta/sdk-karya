# Route Map

Router: React Router v7 (`BrowserRouter` in `src/client/App.tsx`).

| Path | Component | Layout | Access | Summary |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `src/client/pages/public/HomePage.tsx` | `PublicLayout` | Public | Hero courtyard banner + marquee, 4 achievements, Principal greeting, Digital Portals showcase, live D1 news grid, PPDB callout |
| `/profil` | `src/client/pages/public/ProfilPage.tsx` | `PublicLayout` | Public | School profile, SDK TETRALOGI branding, Vision & 7 Missions, 4 Character Pillars, 22 teachers + 8 staff, Kurikulum Merdeka |
| `/fasilitas-sekolah` | `src/client/pages/public/FasilitasPage.tsx` | `PublicLayout` | Public | Facilities hero + stats (40 PCs, 100% Wi-Fi, 24/7 CCTV) + 6 facility cards + PPDB CTA |
| `/berita-kegiatan` | `src/client/pages/public/BeritaPage.tsx` | `PublicLayout` | Public | Live D1 school news/activities with category filters, search, and article modal |
| `/ppdb` | `src/client/pages/public/PpdbPage.tsx` | `PublicLayout` | Public | Online admissions steps, pathways, and D1-backed registration form |
| `/kontak` | `src/client/pages/public/KontakPage.tsx` | `PublicLayout` | Public | Tata Usaha/Humas contact info, WhatsApp CTA, and D1-backed direct inquiry form |
| `/masuk` | `src/client/pages/LoginPage.tsx` | Standalone | Public | Unified role-aware login page with role tabs and 5 quick-demo login cards |
| `/portal/guru` | `src/client/pages/portal/TeacherStaffPortal.tsx` | `PortalShell` | `admin`, `teacher`, `staff` | Dashboard, LMS authoring, grading queue, batch attendance, Progress Report editor, parent messaging, News/PPDB/Contact CMS |
| `/portal/orang-tua` | `src/client/pages/portal/ParentPortal.tsx` | `PortalShell` | `parent` | Multi-child switcher, child overview, printable Progress Report, LMS progress, 30-day attendance, messaging |
| `/portal/belajar` | `src/client/pages/portal/StudentLmsPortal.tsx` | `PortalShell` | `student` | Student dashboard, LMS course catalog, formatted lesson reader + auto-graded quiz, assignment submissions, Progress Report |

## Full Router Configuration (`src/client/App.tsx`)

```tsx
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

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/profil" element={<ProfilPage />} />
            <Route path="/fasilitas-sekolah" element={<FasilitasPage />} />
            <Route path="/berita-kegiatan" element={<BeritaPage />} />
            <Route path="/ppdb" element={<PpdbPage />} />
            <Route path="/kontak" element={<KontakPage />} />
          </Route>
          <Route path="/masuk" element={<LoginPage />} />
          <Route path="/portal/guru" element={<TeacherStaffPortal />} />
          <Route path="/portal/orang-tua" element={<ParentPortal />} />
          <Route path="/portal/belajar" element={<StudentLmsPortal />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
```
