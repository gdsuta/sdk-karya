# SDK Karya Singaraja — Portal Sekolah, Orang Tua & LMS (Cloudflare Workers + D1)

Platform web resmi **SDK Karya Singaraja** (*Yayasan Insan Mandiri Denpasar*, Buleleng, Bali — branding **SDK TETRALOGI**: *"Terdepan dalam Karakter, Termapan dalam Teknologi"* · *Disiplin · Jujur · Terampil · Mandiri*) yang dibangun dengan desain **Architectural Swiss Editorial** (`DESIGN.md`) di atas **Cloudflare Workers + Cloudflare D1**.

---

## Daftar Isi

1. [Ringkasan Fitur & Arsitektur](#1-ringkasan-fitur--arsitektur)
2. [Panduan Pengguna (Guru, Orang Tua, Murid & Pengunjung)](#2-panduan-pengguna)
3. [Akun Demo (Khusus Uji Coba)](#3-akun-demo-khusus-uji-coba)
4. [Fitur Keamanan & Praktik Hardening Produksi](#4-fitur-keamanan--praktik-hardening-produksi)
5. [Tutorial Cepat Memperbarui Konten & Tampilan](#5-tutorial-cepat-memperbarui-konten--tampilan)
6. [Menghapus Akun Demo & Memasukkan Data Sekolah Asli](#6-menghapus-akun-demo--memasukkan-data-sekolah-asli)
7. [Panduan Migrasi untuk Administrator Sekolah (Repo & Cloudflare Sendiri)](#7-panduan-migrasi-untuk-administrator-sekolah)
8. [Pengembangan Lokal, Pengujian & Pemecahan Masalah](#8-pengembangan-lokal-pengujian--pemecahan-masalah)
9. [Pemeliharaan, Backup & Pemulihan Database D1](#9-pemeliharaan-backup--pemulihan-database-d1)

---

## 1. Ringkasan Fitur & Arsitektur

### Modul Aplikasi
- **Website Publik Sekolah**:
  - `/` **Beranda** — Hero editorial, capaian sekolah (`Akreditasi A`, 4 Program Unggulan, 40 PC Lab Komputer, 15 Ekskul), sambutan Kepala Sekolah, gerbang ekosistem digital, berita terkini langsung dari D1, dan ajakan PPDB.
  - `/profil` **Profil Sekolah** — Branding *SDK TETRALOGI*, Visi & 7 Misi, 4 Pilar Karakter, data 22 tenaga pendidik & 8 staf, serta Kurikulum Merdeka + Muatan Lokal Bali.
  - `/fasilitas-sekolah` **Fasilitas Sekolah** — Ruang Kelas, Lab Komputer (40 unit), Perpustakaan, Lapangan, Ruang UKS, dan Toilet Bersih.
  - `/berita-kegiatan` **Berita & Kegiatan** — Artikel dinamis dari D1 dengan filter kategori, pencarian, dan pembaca artikel lengkap.
  - `/ppdb` **PPDB / SPMB Online** — Tahapan pendaftaran + formulir online yang menghasilkan kode registrasi unik (`PPDB-2026-XXXXXX`) dan tersimpan langsung ke D1.
  - `/kontak` **Kontak & Lokasi** — Informasi Tata Usaha/Humas, tautan WhatsApp langsung, Google Maps, dan formulir pertanyaan tersimpan di D1.
- **Gerbang Masuk Terpadu (`/masuk`)**: Autentikasi berbasis peran (*Role-Based Access Control*) menggunakan email sekolah atau username.
- **Portal Guru & Staf (`/portal/guru`)**: Dasbor KPI sekolah, manajemen kelas & daftar murid, penyusunan mata pelajaran/modul/kuis/tugas LMS, antrean penilaian tugas, absensi harian per kelas, editor **Rapor Perkembangan Kurikulum Merdeka & 4 Pilar Karakter** dengan pratinjau cetak, komunikasi orang tua, serta CMS Berita, Verifikasi PPDB, dan Layanan Humas.
- **Portal Orang Tua (`/portal/orang-tua`)**: Pemilih multi-anak (*multi-child switcher*), ringkasan akademik & karakter, **Rapor Perkembangan siap cetak/simpan PDF**, pemantauan progres LMS anak, riwayat kehadiran 30 hari, dan pesan resmi dengan Wali Kelas.
- **Learning Portal & LMS Murid (`/portal/belajar`)**: Katalog mata pelajaran per kelas, pembaca modul materi berformat Markdown, **Kuis Evaluasi Mandiri** berpenilaian otomatis di server, pengumpulan tugas daring beserta umpan balik guru, dan Rapor Perkembangan pribadi.

### Arsitektur Teknis
```text
Pengguna (Browser / Mobile)
        │ HTTPS
        ▼
Cloudflare Edge Network (Workers)
  ├── Static Assets (./dist) ────────► React 19 + Vite + Tailwind CSS (SPA)
  └── Hono API Worker (/api/*) ──────► PBKDF2 Auth + RBAC + Business Logic
                │
                ▼
     Cloudflare D1 (SQLite — APAC)
     (15 Tabel Relasional + Observability Logs & Traces)
```

### Struktur Direktori Utama
```text
├── DESIGN.md                        # Sumber kebenaran sistem desain (@google/design.md)
├── design-tokens/                   # Token hasil ekspor (tailwind.theme.json & tokens.json)
├── migrations/
│   ├── 0001_init.sql                # Skema 15 tabel & indeks Cloudflare D1
│   └── seed.sql                     # Data awal demo (hapus di produksi setelah migrasi data asli)
├── scripts/
│   ├── hash-password.mjs            # Generator hash PBKDF2-SHA256 untuk akun produksi
│   ├── sync-design-tokens.ts        # Ekspor DESIGN.md -> design-tokens/
│   ├── d1-sqlite-adapter.ts         # Adapter SQLite lokal (Node v26 node:sqlite)
│   ├── local-server.ts              # Server preview lokal tanpa workerd.exe
│   └── verify-e2e.ts                # Pengujian API & RBAC end-to-end (6 skenario)
├── src/
│   ├── client/                      # Aplikasi React (halaman publik, login, 3 portal)
│   ├── worker/                      # Backend Cloudflare Worker (Hono + Web Crypto Auth + D1)
│   └── shared/types.ts              # Tipe TypeScript bersama frontend & backend
├── wrangler.jsonc                   # Konfigurasi Cloudflare Workers, Static Assets & D1
└── tailwind.config.js               # Memuat langsung design-tokens/tailwind.theme.json
```

---

## 2. Panduan Pengguna

### Untuk Kepala Sekolah, Guru & Staf Tata Usaha (`/portal/guru`)
1. Buka `/masuk` lalu masuk menggunakan akun staf/guru.
2. **Mengelola Materi & Tugas LMS** (*tab `02 Kelola LMS & Materi`*):
   - Buat mata pelajaran baru atau pilih mata pelajaran yang sudah ada.
   - Tambahkan **Modul Materi** (mendukung format `### Judul`, `**tebal**`, daftar `- `, dan `1. `) beserta pertanyaan **Kuis Evaluasi Mandiri** opsional.
   - Buat **Tugas / Proyek** dengan tenggat waktu (*due date*) dan bobot nilai maksimal.
3. **Menilai Tugas Murid** (*tab `03 Penilaian Tugas`*):
   - Baca jawaban murid pada antrean, isi nilai (`0–100`), tulis apresiasi/umpan balik, lalu klik **Simpan Nilai** atau **Revisi**.
4. **Mencatat Absensi Harian** (*tab `04 Absensi Harian`*):
   - Pilih kelas dan tanggal, klik status tiap murid (`HADIR`, `IZIN`, `SAKIT`, `ALPA`), tambahkan catatan bila perlu, lalu klik **Simpan Absensi**. Data langsung terlihat oleh Orang Tua.
5. **Mengisi & Menerbitkan Rapor Perkembangan** (*tab `05 Rapor Perkembangan`*):
   - Pilih nama murid, perbarui nilai tiap mata pelajaran & deskripsi capaian kompetensi Kurikulum Merdeka, atur skor **4 Pilar Karakter** (*Disiplin, Jujur, Terampil, Mandiri*), isi catatan Wali Kelas, klik **Pratinjau Cetak Rapor** untuk memeriksa tampilan cetak, lalu centang **Terbitkan ke Portal Orang Tua & Murid** dan klik **Simpan**.
6. **Mengelola Berita, PPDB & Pesan Humas** (*tab `07 Berita, PPDB & Humas`*):
   - Publikasikan berita/pengumuman baru — artikel langsung tampil di Beranda (`/`) dan halaman `/berita-kegiatan`.
   - Ubah status pendaftar PPDB (`menunggu` → `verifikasi` → `diterima` / `ditolak`) dan status pertanyaan kontak (`baru` → `dibalas` → `selesai`).

### Untuk Orang Tua Murid (`/portal/orang-tua`)
1. Masuk di `/masuk` menggunakan akun orang tua.
2. Jika memiliki lebih dari satu anak di SDK Karya Singaraja, pilih nama anak pada tombol pemilih di bagian atas.
3. Pantau nilai akademik, indeks 4 pilar karakter, progres modul LMS, dan riwayat kehadiran harian.
4. Buka tab **`02 Rapor Perkembangan`** lalu klik **`Cetak / Simpan PDF`** (pilih *Save as PDF* di dialog cetak browser) untuk menyimpan rapor resmi.
5. Gunakan tab **`05 Pesan Wali Kelas`** untuk berkomunikasi langsung dengan guru kelas.

### Untuk Murid (`/portal/belajar`)
1. Masuk di `/masuk` dengan akun murid.
2. Buka tab **`02 Mata Pelajaran (LMS)`**, pilih mata pelajaran, baca modul pembelajaran, lalu kerjakan **Kuis Evaluasi Mandiri** untuk mendapatkan skor instan dan menandai modul selesai.
3. Buka sub-tab **`Tugas & Proyek`** untuk mengirim jawaban tugas dan melihat nilai serta catatan apresiasi dari guru.

---

## 3. Akun Demo (Khusus Uji Coba)

> **PERINGATAN PRODUKSI:** Akun berikut berasal dari `migrations/seed.sql` dan **wajib dihapus** setelah data sekolah asli dimasukkan (lihat [Bagian 6](#6-menghapus-akun-demo--memasukkan-data-sekolah-asli)).

Kata sandi seluruh akun demo: `Karya2026!`

| Peran | Username | Email | Portal Tujuan |
| :--- | :--- | :--- | :--- |
| Kepala Sekolah / Admin | `kepsek` | `kepsek@sdkatolikkarya.sch.id` | `/portal/guru` |
| Guru / Wali Kelas 5A | `guru5a` | `guru.5a@sdkatolikkarya.sch.id` | `/portal/guru` |
| Staf Tata Usaha / SPMB | `stafftu` | `tu@sdkatolikkarya.sch.id` | `/portal/guru` |
| Orang Tua (2 Anak: 5A & 4A) | `ortu.wijaya` | `ortu.wijaya@gmail.com` | `/portal/orang-tua` |
| Murid Kelas 5A | `nadia5a` | `kadek.nadia@siswa.sdkatolikkarya.sch.id` | `/portal/belajar` |
| Murid Kelas 4A | `bagus4a` | `komang.bagus@siswa.sdkatolikkarya.sch.id` | `/portal/belajar` |

---

## 4. Fitur Keamanan & Praktik Hardening Produksi

### Keamanan yang Sudah Terbangun di Aplikasi
1. **Enkripsi Kata Sandi Kuat (`PBKDF2-SHA256`)** — Diimplementasikan di `src/worker/auth.ts` menggunakan Web Crypto API standar Cloudflare Workers:
   - **100.000 iterasi** `PBKDF2-SHA256` dengan **salt acak 128-bit** unik per pengguna (`pbkdf2:100000:<salt_hex>:<hash_hex>`).
   - Verifikasi menggunakan perbandingan waktu konstan (`timingSafeEqual`) untuk mencegah *timing attacks*.
   - Kata sandi mentah (*plaintext*) tidak pernah disimpan atau dikirim kembali melalui respons API.
2. **Manajemen Sesi Server-Side & Cookie Aman**:
   - Token sesi acak kriptografis **256-bit** (`crypto.getRandomValues`) disimpan di tabel D1 `sessions` dengan masa kedaluwarsa (`SESSION_TTL_HOURS`, default 168 jam / 7 hari).
   - Cookie `sdk_karya_session` dikonfigurasi dengan atribut **`HttpOnly`** (tidak dapat dibaca JavaScript/XSS), **`SameSite=Lax`** (mitigasi CSRF), dan **`Secure`** otomatis pada koneksi HTTPS produksi.
   - Proses logout menghapus sesi secara permanen dari D1 dan mengosongkan cookie browser.
3. **Kontrol Akses Berbasis Peran (RBAC) & Isolasi Data Anak**:
   - Setiap rute `/api/lms/*` dan `/api/portal/*` memverifikasi sesi aktif di server (`src/worker/index.ts`) serta peran pengguna (`admin`, `teacher`, `staff`, `parent`, `student`).
   - Akun `parent` diverifikasi melalui tabel relasi `parent_students` pada setiap permintaan (`courses`, `attendance`, `progress-reports`) sehingga **orang tua hanya dapat melihat data anaknya sendiri**, bukan data murid lain.
   - Rute CMS (`news`, `ppdb`, `inquiries`) dan penilaian tugas menolak akses dari peran `parent` maupun `student` dengan status HTTP `403 Forbidden`.
4. **Proteksi SQL Injection**:
   - Seluruh query Cloudflare D1 menggunakan *prepared statements* terparameterisasi (`.prepare(...).bind(...)`) tanpa interpolasi string input pengguna.
5. **Integritas Relasional & Routing Aman**:
   - Skema D1 mengaktifkan `PRAGMA foreign_keys = ON` dan `CHECK` constraints untuk peran, status kehadiran, status tugas, dan status PPDB.
   - `wrangler.jsonc` menetapkan `"run_worker_first": ["/api/*"]` agar permintaan API selalu melewati Worker dan tidak pernah jatuh ke fallback HTML.
6. **Observabilitas Produksi**:
   - `wrangler.jsonc` mengaktifkan **Cloudflare Workers Logs & Traces** (`observability.enabled: true`, `traces.enabled: true`) untuk memantau kesalahan, latensi, dan audit aktivitas API di Dashboard Cloudflare.

### Daftar Periksa Hardening Sebelum Operasional Penuh
- [ ] **Hapus semua akun demo** dari D1 dan hapus blok tombol `Akun Demo Cepat` di `src/client/pages/LoginPage.tsx`.
- [ ] **Aktifkan Cloudflare WAF & Rate Limiting** pada endpoint `POST /api/auth/login` (misalnya maks 10 percobaan / menit per IP) melalui **Cloudflare Dashboard → Security → WAF → Rate limiting rules** untuk mencegah *brute-force*.
- [ ] **Gunakan Domain Resmi Sekolah dengan HTTPS Penuh** (TLS 1.3 & *Always Use HTTPS* aktif di zona DNS Cloudflare).
- [ ] **Pembersihan Sesi Kedaluwarsa Berkala**: Jalankan query berikut secara berkala (atau tambahkan Cloudflare Cron Trigger):
  ```sql
  DELETE FROM sessions WHERE expires_at <= datetime('now');
  ```
- [ ] **Aktifkan Backup D1 Terjadwal** (lihat [Bagian 9](#9-pemeliharaan-backup--pemulihan-database-d1)).
- [ ] **Jangan Pernah Commit Rahasia**: Pastikan `.dev.vars`, `.env`, dan file kunci API tetap tercantum di `.gitignore`.

---

## 5. Tutorial Cepat Memperbarui Konten & Tampilan

### A. Konten Dinamis (Tanpa Coding — Langsung dari Browser)
Guru, Kepala Sekolah, dan Staf TU dapat langsung memperbarui konten berikut melalui `/portal/guru`:
- **Berita, Kegiatan & Pengumuman** → Tab `07 Berita, PPDB & Humas` (langsung tayang di Beranda & `/berita-kegiatan`).
- **Materi Belajar, Kuis & Tugas LMS** → Tab `02 Kelola LMS & Materi`.
- **Absensi & Rapor Perkembangan Murid** → Tab `04 Absensi Harian` & `05 Rapor Perkembangan`.

### B. Konten Statis Profil Sekolah (Foto, Sambutan, Visi/Misi, Fasilitas, Kontak)
1. Buka file **`src/client/data/schoolData.ts`**.
2. Edit bagian yang diinginkan:
   - `SCHOOL_INFO` — nama sekolah, email, nomor WhatsApp, alamat, jam operasional, nama Kepala Sekolah, tautan Facebook/Instagram/TikTok/WhatsApp, dan URL foto (`images`).
   - `PRINCIPAL_GREETING` — paragraf sambutan Kepala Sekolah.
   - `SCHOOL_MISSIONS` & `CHARACTER_PILLARS` — 7 misi dan 4 pilar karakter.
   - `FACILITIES` — daftar 6 fasilitas sekolah beserta judul, deskripsi, label, dan foto.
3. Uji build lalu deploy ulang:
   ```powershell
   npm.cmd run build
   npx.cmd wrangler deploy
   ```

### C. Mengubah Warna, Tipografi & Sistem Desain (`DESIGN.md`)
Seluruh tampilan aplikasi dikelola secara terpusat melalui **`DESIGN.md`** (mengikuti spesifikasi [google-labs-code/design.md](https://github.com/google-labs-code/design.md)):
1. Edit token warna, font, spasi, atau radius pada `DESIGN.md`.
2. Validasi struktur & rasio kontras WCAG AA (minimal 4.5:1):
   ```powershell
   npm.cmd run design:lint
   ```
3. Sinkronkan token ke `design-tokens/tailwind.theme.json` dan `design-tokens/tokens.json`:
   ```powershell
   npm.cmd run design:sync
   ```
4. Rebuild dan deploy (`npm.cmd run build` lalu `npx.cmd wrangler deploy`).

---

## 6. Menghapus Akun Demo & Memasukkan Data Sekolah Asli

Ikuti urutan langkah berikut agar transisi dari data demo ke data sekolah asli berjalan bersih tanpa mengunci akses administrator.

### Langkah 1 — Buat Hash Kata Sandi untuk Akun Asli
Gunakan skrip bawaan `scripts/hash-password.mjs` (menghasilkan format `pbkdf2:100000:<salt>:<hash>` yang kompatibel 100% dengan Worker):
```powershell
node scripts/hash-password.mjs "SandiKuatKepsek2026!"
```
Salin string hash yang dihasilkan.

### Langkah 2 — Masukkan Akun Admin / Guru / Orang Tua / Murid Asli ke D1
Buat file SQL lokal sementara (misalnya `production-setup.sql`, **jangan di-commit ke Git!**):
```sql
-- 1. Tambahkan akun Kepala Sekolah / Admin IT asli terlebih dahulu
INSERT INTO users (id, email, username, password_hash, full_name, role, title, phone, avatar_initials)
VALUES (
  'usr-admin-real-1',
  'admin@sdkatolikkarya.sch.id',
  'admin.karya',
  'PASTE_HASH_DARI_SCRIPT_DI_SINI',
  'Putu Virma Andari Dewi, S.Pd',
  'admin',
  'Kepala SDK Karya Singaraja',
  '081337366202',
  'PV'
);

-- 2. Contoh menambahkan kelas & murid asli
INSERT OR IGNORE INTO classes (id, name, grade_level, academic_year, homeroom_teacher_id)
VALUES ('kelas-1a-2026', 'Kelas 1A', 1, '2026/2027', 'usr-admin-real-1');

-- 3. Hubungkan akun orang tua ke anak (parent_students)
-- INSERT INTO parent_students (parent_user_id, student_id, relationship) VALUES ('usr-parent-real-1', 'std-real-1', 'Ibu');
```
Jalankan ke database D1 produksi:
```powershell
npx.cmd wrangler d1 execute sdk-karya-db --remote --file=./production-setup.sql
```
**Verifikasi terlebih dahulu** bahwa Anda dapat masuk ke `/masuk` dengan akun admin asli baru tersebut!

### Langkah 3 — Hapus Semua Akun & Data Demo
Setelah akun admin asli terverifikasi bisa login, buat file `remove-demo-data.sql` (jangan di-commit) dan jalankan ke D1 produksi:
```sql
PRAGMA foreign_keys = ON;

-- Hapus sesi demo
DELETE FROM sessions WHERE user_id IN (
  'usr-admin-1', 'usr-teacher-1', 'usr-staff-1',
  'usr-parent-1', 'usr-student-1', 'usr-student-2'
);

-- Hapus data contoh PPDB, kontak, pesan, rapor, absensi, tugas & modul demo
DELETE FROM ppdb_applications WHERE id = 'ppdb-1';
DELETE FROM contact_inquiries WHERE id = 'inq-1';
DELETE FROM teacher_parent_messages WHERE id IN ('msg-1', 'msg-2');
DELETE FROM progress_reports WHERE id IN ('rpt-std-1-2026g', 'rpt-std-2-2026g');
DELETE FROM attendance WHERE id LIKE 'att-%';
DELETE FROM submissions WHERE id IN ('sub-1', 'sub-2', 'sub-3', 'sub-4');
DELETE FROM lesson_progress WHERE student_id IN ('std-1', 'std-2');
DELETE FROM assignments WHERE id IN ('asg-1', 'asg-2', 'asg-3', 'asg-4', 'asg-5');
DELETE FROM lessons WHERE id IN ('lsn-mtk-1', 'lsn-mtk-2', 'lsn-inf-1', 'lsn-inf-2', 'lsn-ipas-1', 'lsn-pak-1', 'lsn-bind-1', 'lsn-mtk4-1');
DELETE FROM courses WHERE id IN ('crs-mtk-5a', 'crs-inf-5a', 'crs-ipas-5a', 'crs-pak-5a', 'crs-bind-5a', 'crs-mtk-4a', 'crs-inf-4a');
DELETE FROM parent_students WHERE parent_user_id = 'usr-parent-1';
DELETE FROM students WHERE id IN ('std-1', 'std-2', 'std-3', 'std-4', 'std-5', 'std-6');
DELETE FROM classes WHERE id IN ('kelas-4a', 'kelas-5a', 'kelas-6a');

-- Hapus 6 akun pengguna demo
DELETE FROM users WHERE id IN (
  'usr-admin-1', 'usr-teacher-1', 'usr-staff-1',
  'usr-parent-1', 'usr-student-1', 'usr-student-2'
);
```
Eksekusi ke D1 remote:
```powershell
npx.cmd wrangler d1 execute sdk-karya-db --remote --file=./remove-demo-data.sql
```
*(Catatan: Berita asli sekolah di tabel `news_posts` dapat dipertahankan atau dihapus/diedit langsung melalui menu CMS di `/portal/guru`.)*

### Langkah 4 — Hapus Tombol "Akun Demo Cepat" di Halaman Login
1. Buka **`src/client/pages/LoginPage.tsx`**.
2. Hapus konstanta `DEMO_ACCOUNTS` dan blok JSX `{/* Quick Demo Accounts */}` (tombol login 1-klik demo).
3. Rebuild dan deploy ulang agar halaman `/masuk` produksi bersih tanpa kredensial demo:
   ```powershell
   npm.cmd run build
   npx.cmd wrangler deploy
   ```
4. Hapus file lokal sementara `production-setup.sql` dan `remove-demo-data.sql` dari komputer Anda.

---

## 7. Panduan Migrasi untuk Administrator Sekolah

Panduan ini ditujukan bagi administrator IT sekolah yang ingin memindahkan seluruh kode dan infrastruktur ke **akun GitHub milik sekolah** dan **akun Cloudflare milik sekolah**.

### Prasyarat
- **Node.js v22+** (disarankan Node.js v22 LTS atau v26) dan **Git** terpasang.
- Akun **GitHub** resmi sekolah (disarankan menggunakan repositori *Private* atau *Organization*).
- Akun **Cloudflare** resmi sekolah (paket *Free* sudah mencakup Cloudflare Workers & D1 untuk skala sekolah dasar; pantau kuota di Dashboard Cloudflare).

### Tahap 1 — Migrasi Repositori GitHub ke Akun Sekolah
1. Buat repositori baru yang kosong di akun GitHub sekolah (misal: `https://github.com/sdk-karya-singaraja/portal-web.git`).
2. Clone repositori sumber lalu arahkan `origin` ke repositori sekolah:
   ```powershell
   git clone https://github.com/gdsuta/sdk-karya.git sdk-karya-sekolah
   cd sdk-karya-sekolah
   git remote set-url origin https://github.com/sdk-karya-singaraja/portal-web.git
   git push -u origin main
   ```

### Tahap 2 — Instalasi Dependensi & Login Cloudflare Sekolah
```powershell
npm.cmd install
npx.cmd wrangler logout
npx.cmd wrangler login
```
Pastikan akun yang login di browser adalah **akun Cloudflare resmi sekolah** (verifikasi dengan `npx.cmd wrangler whoami`).

### Tahap 3 — Buat Database D1 Baru di Akun Cloudflare Sekolah
```powershell
npx.cmd wrangler d1 create sdk-karya-db --location apac
```
Salin `database_id` (UUID) yang muncul dari output terminal, lalu perbarui file **`wrangler.jsonc`**:
```jsonc
{
  "name": "sdk-karya-singaraja", // ubah jika ingin nama Worker berbeda
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "sdk-karya-db",
      "database_id": "<TEMPEL_DATABASE_ID_BARU_DI_SINI>",
      "migrations_dir": "migrations"
    }
  ]
}
```

### Tahap 4 — Terapkan Skema Database & Deploy Worker
```powershell
# 1. Buat seluruh 15 tabel di D1 sekolah
npm.cmd run db:migrate:remote

# 2. (Opsional — hanya untuk uji coba awal; lewati jika langsung memasukkan data asli)
# npm.cmd run db:seed:remote

# 3. Build frontend & deploy ke Cloudflare Workers
npm.cmd run build
npx.cmd wrangler deploy
```

### Tahap 5 — Menghubungkan Domain Resmi Sekolah (mis. `sdkatolikkarya.sch.id`)
1. Tambahkan domain `sdkatolikkarya.sch.id` ke akun Cloudflare sekolah (ikuti instruksi pemindahan *nameserver* di registrar `.sch.id` PANDI).
2. Buka **Cloudflare Dashboard → Compute (Workers) → Workers & Pages → `sdk-karya-singaraja` → Settings → Domains & Routes → Add → Custom Domain**.
3. Masukkan `sdkatolikkarya.sch.id` (dan/atau `www.sdkatolikkarya.sch.id` atau `portal.sdkatolikkarya.sch.id`). Cloudflare otomatis menerbitkan sertifikat SSL/TLS dan merutekan trafik ke Worker.

### Tahap 6 — (Disarankan) Auto-Deploy CI/CD via GitHub (Cloudflare Workers Builds)
Agar setiap `git push` ke branch `main` otomatis ter-build dan ter-deploy di server Linux Cloudflare:
1. Di **Cloudflare Dashboard → Workers & Pages → `sdk-karya-singaraja` → Settings → Build**.
2. Hubungkan akun GitHub sekolah dan pilih repositori `portal-web` (branch `main`).
3. Atur:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`

---

## 8. Pengembangan Lokal, Pengujian & Pemecahan Masalah

### Menjalankan Secara Lokal (macOS / Linux / Windows Standar)
```bash
npm install
npm run db:migrate:local
npm run db:seed:local
npm run preview        # Build + jalankan Worker di http://127.0.0.1:8787
```

Untuk pengembangan dengan *Hot Module Reload* frontend:
```bash
# Terminal 1: API Worker (port 8787)
npm run dev:worker

# Terminal 2: Vite Dev Server (port 5173, otomatis proxy /api -> 8787)
npm run dev
```

### Catatan Khusus Windows (PowerShell & Smart App Control)
- **PowerShell Execution Policy (`npm.ps1 cannot be loaded`)**: Gunakan **`npm.cmd`** dan **`npx.cmd`**, atau jalankan sekali:
  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
  ```
- **Windows Smart App Control (`X [ERROR] spawn UNKNOWN` pada `wrangler --local` / `workerd.exe`)**:
  - Aplikasi ini menggunakan `@rollup/wasm-node` agar `vite build` berjalan tanpa biner `.node` native.
  - Untuk menjalankan server lokal + SQLite tanpa `workerd.exe`, gunakan fallback resmi berbasis `node:sqlite` (Node.js v22.5+ / v26):
    ```powershell
    npm.cmd run build
    npm.cmd run dev:local     # Aktif di http://127.0.0.1:8787 dengan DB .wrangler/local-dev.sqlite
    ```
  - Perintah **remote** (`wrangler d1 execute --remote`, `wrangler deploy`) berkomunikasi langsung ke API Cloudflare sehingga tetap berjalan normal di Windows.

### Skrip Kualitas & Pengujian
| Perintah | Fungsi |
| :--- | :--- |
| `npm.cmd run design:lint` | Validasi `DESIGN.md` (struktur, referensi token, kontras WCAG AA) |
| `npm.cmd run design:sync` | Ekspor `DESIGN.md` ke `design-tokens/tailwind.theme.json` & `tokens.json` |
| `npm.cmd run typecheck` | Pemeriksaan TypeScript untuk frontend React & backend Worker |
| `npm.cmd run test:e2e` | Pengujian otomatis 6 skenario (Health, Public API, Auth/Quiz/LMS, Parent Multi-Child, Teacher Grading/Attendance/CMS, dan RBAC 403) |
| `npm.cmd run build` | Build produksi frontend ke `./dist` |

---

## 9. Pemeliharaan, Backup & Pemulihan Database D1

### Backup Rutin Database Produksi (Mingguan / Sebelum Perubahan Besar)
```powershell
npx.cmd wrangler d1 export sdk-karya-db --remote --output=./backup-sdk-karya-YYYY-MM-DD.sql
```
Simpan file `.sql` hasil backup di Google Drive / penyimpanan terenkripsi resmi sekolah (jangan simpan di repositori Git publik).

### Pemulihan Point-in-Time (Cloudflare D1 Time Travel)
Cloudflare D1 menyediakan *Time Travel* (pemulihan hingga 30 hari ke belakang):
```powershell
# Lihat bookmark / titik waktu terakhir
npx.cmd wrangler d1 time-travel info sdk-karya-db

# Pulihkan ke timestamp tertentu (format ISO-8601 UTC)
npx.cmd wrangler d1 time-travel restore sdk-karya-db --timestamp="2026-12-06T00:00:00Z"
```

### Audit Log & Pelacakan Error
Buka **Cloudflare Dashboard → Workers & Pages → `sdk-karya-singaraja` → Observability** untuk melihat log permintaan real-time, jejak (*traces*) eksekusi API, dan peringatan error.

---

*Dikembangkan untuk keluarga besar **SDK Karya Singaraja** — Yayasan Insan Mandiri Denpasar.*
*Disiplin · Jujur · Terampil · Mandiri.*
