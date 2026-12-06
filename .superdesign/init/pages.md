# Page Component Dependency Trees

## / (Home Page)
Entry: `src/client/pages/public/HomePage.tsx`
Dependencies:
- `src/client/components/PublicLayout.tsx`
  - `src/client/data/schoolData.ts`
  - `src/client/context/AuthContext.tsx`
- `src/client/data/schoolData.ts`
- `src/client/lib/api.ts`
- `src/shared/types.ts`

## /profil (Profil Sekolah)
Entry: `src/client/pages/public/ProfilPage.tsx`
Dependencies:
- `src/client/components/PublicLayout.tsx`
- `src/client/data/schoolData.ts`

## /fasilitas-sekolah (Fasilitas Sekolah)
Entry: `src/client/pages/public/FasilitasPage.tsx`
Dependencies:
- `src/client/components/PublicLayout.tsx`
- `src/client/data/schoolData.ts`

## /berita-kegiatan (Berita & Kegiatan)
Entry: `src/client/pages/public/BeritaPage.tsx`
Dependencies:
- `src/client/components/PublicLayout.tsx`
- `src/client/data/schoolData.ts`
- `src/client/lib/api.ts`
- `src/shared/types.ts`

## /ppdb (PPDB Online)
Entry: `src/client/pages/public/PpdbPage.tsx`
Dependencies:
- `src/client/components/PublicLayout.tsx`
- `src/client/lib/api.ts`

## /kontak (Kontak & Lokasi)
Entry: `src/client/pages/public/KontakPage.tsx`
Dependencies:
- `src/client/components/PublicLayout.tsx`
- `src/client/data/schoolData.ts`
- `src/client/lib/api.ts`

## /masuk (Unified Role Login)
Entry: `src/client/pages/LoginPage.tsx`
Dependencies:
- `src/client/context/AuthContext.tsx`
- `src/client/data/schoolData.ts`

## /portal/guru (Teacher & Staff Portal)
Entry: `src/client/pages/portal/TeacherStaffPortal.tsx`
Dependencies:
- `src/client/components/PortalShell.tsx`
  - `src/client/context/AuthContext.tsx`
- `src/client/components/ProgressReportCard.tsx`
  - `src/client/data/schoolData.ts`
- `src/client/lib/api.ts`
- `src/shared/types.ts`

## /portal/orang-tua (Parent Portal)
Entry: `src/client/pages/portal/ParentPortal.tsx`
Dependencies:
- `src/client/components/PortalShell.tsx`
- `src/client/components/ProgressReportCard.tsx`
- `src/client/lib/api.ts`
- `src/shared/types.ts`

## /portal/belajar (Student Learning Portal & LMS)
Entry: `src/client/pages/portal/StudentLmsPortal.tsx`
Dependencies:
- `src/client/components/PortalShell.tsx`
- `src/client/components/ProgressReportCard.tsx`
- `src/client/lib/api.ts`
- `src/shared/types.ts`
