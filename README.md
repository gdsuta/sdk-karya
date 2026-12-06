# SDK Karya Singaraja — Portal Sekolah, Orang Tua & LMS (Cloudflare Workers + D1)

Website resmi hasil kloning dan pengembangan dari [sdkatolikkarya.sch.id](https://sdkatolikkarya.sch.id/) (**SDK Karya Singaraja — Yayasan Insan Mandiri Denpasar**, branding *SDK TETRALOGI: "Terdepan dalam Karakter, Termapan dalam Teknologi"*) yang dilengkapi dengan:

1. **Website Publik Lengkap** (`Beranda`, `Profil Sekolah`, `Fasilitas Sekolah`, `Berita & Kegiatan`, `PPDB Online`, `Kontak & Lokasi`)
2. **Portal Guru & Staf (`/portal/guru`)** — Manajemen kelas & murid, penyusunan modul LMS + kuis, antrean penilaian tugas, absensi harian, editor Rapor Perkembangan Kurikulum Merdeka & 4 Pilar Karakter (*Disiplin, Jujur, Terampil, Mandiri*), pesan orang tua, serta CMS Berita, PPDB, & Humas
3. **Portal Orang Tua (`/portal/orang-tua`)** — Multi-child switcher, ringkasan akademik & karakter, Rapor Perkembangan siap cetak/PDF, pemantauan progres LMS, rekap kehadiran 30 hari, dan komunikasi langsung dengan Wali Kelas
4. **Learning Portal & LMS Murid (`/portal/belajar`)** — Katalog mata pelajaran, modul materi terstruktur, kuis evaluasi mandiri dengan penilaian otomatis, pengumpulan tugas daring, dan rapor perkembangan

## Tech Stack
- **Design System**: [DESIGN.md](./DESIGN.md) (`@google/design.md` spec + Tailwind v3 & W3C DTCG token export)
- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS, React Router, Lucide Icons
- **Backend & Hosting**: Cloudflare Workers + Static Assets + Hono API
- **Database**: Cloudflare D1 (SQLite)
- **Keamanan Auth**: Web Crypto PBKDF2-SHA256 (100.000 iterasi) + HTTP-only Session Cookies

## Sistem Desain (`DESIGN.md`)
Seluruh warna, tipografi, spasi, radius sudut, dan panduan komponen dikelola di [`DESIGN.md`](./DESIGN.md) menggunakan spesifikasi [google-labs-code/design.md](https://github.com/google-labs-code/design.md):
```bash
# Validasi struktur, referensi token, dan rasio kontras WCAG AA
npm run design:lint

# Sinkronkan token ke design-tokens/tailwind.theme.json & design-tokens/tokens.json
npm run design:sync
```

## Akun Demo (Seed Data)
Kata sandi semua akun demo: `Karya2026!`

| Peran | Username | Email | Portal |
| --- | --- | --- | --- |
| Kepala Sekolah / Admin | `kepsek` | `kepsek@sdkatolikkarya.sch.id` | `/portal/guru` |
| Guru / Wali Kelas 5A | `guru5a` | `guru.5a@sdkatolikkarya.sch.id` | `/portal/guru` |
| Staf Tata Usaha / SPMB | `stafftu` | `tu@sdkatolikkarya.sch.id` | `/portal/guru` |
| Orang Tua (2 Anak: 5A & 4A) | `ortu.wijaya` | `ortu.wijaya@gmail.com` | `/portal/orang-tua` |
| Murid Kelas 5A | `nadia5a` | `kadek.nadia@siswa.sdkatolikkarya.sch.id` | `/portal/belajar` |
| Murid Kelas 4A | `bagus4a` | `komang.bagus@siswa.sdkatolikkarya.sch.id` | `/portal/belajar` |

## Pengembangan Lokal

```bash
# 1. Instal dependensi
npm install

# 2. Jalankan migrasi & seed database Cloudflare D1 lokal
npm run db:migrate:local
npm run db:seed:local

# 3. Build frontend & jalankan Cloudflare Worker lokal (http://127.0.0.1:8787)
npm run preview
```

> **Catatan Windows Smart App Control**: Jika `workerd.exe` diblokir oleh kebijakan Windows Application Control di komputer lokal, Anda tetap dapat menjalankan aplikasi penuh (frontend `dist/` + Hono Worker API + SQLite lokal) dengan:
> ```bash
> npm run build
> npm run dev:local
> ```
> Dan menjalankan pengujian API end-to-end dengan `npm run test:e2e`.

Untuk pengembangan dengan Hot Reload frontend:
```bash
# Terminal 1: Cloudflare Worker API (port 8787)
npm run dev:worker

# Terminal 2: Vite dev server (port 5173, proxy /api -> 8787)
npm run dev
```

## Deploy ke Cloudflare Workers

```bash
# 1. Login Wrangler ke akun Cloudflare Anda
npx wrangler login

# 2. Buat database D1 produksi (salin database_id ke wrangler.jsonc)
npx wrangler d1 create sdk-karya-db

# 3. Terapkan skema & data awal ke D1 remote
npm run db:migrate:remote
npm run db:seed:remote

# 4. Build dan deploy ke Cloudflare Workers
npm run deploy
```
