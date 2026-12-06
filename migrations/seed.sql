-- SDK Karya Singaraja — Realistic Seed Data
-- Demo Password for all accounts: Karya2026!

PRAGMA foreign_keys = ON;

-- 1. USERS
INSERT OR IGNORE INTO users (id, email, username, password_hash, full_name, role, title, phone, avatar_initials) VALUES
('usr-admin-1', 'kepsek@sdkatolikkarya.sch.id', 'kepsek', 'pbkdf2:100000:a1b2c3d4e5f60718293a4b5c6d7e8f90:6cfede037dce36c965b24a51a9ffd34570a15630acef82a6fc8e89b59a7a7283', 'Putu Virma Andari Dewi, S.Pd', 'admin', 'Kepala SDK Karya Singaraja', '081337366202', 'PV'),
('usr-teacher-1', 'guru.5a@sdkatolikkarya.sch.id', 'guru5a', 'pbkdf2:100000:b2c3d4e5f60718293a4b5c6d7e8f90a1:3c645a8dcd0932c3eff1c5751cfb7858c025a555cc5f793c77d70202364ed1d3', 'I Made Surya Pratama, S.Pd', 'teacher', 'Wali Kelas 5A · Guru Matematika & TIK', '081238450112', 'MS'),
('usr-staff-1', 'tu@sdkatolikkarya.sch.id', 'stafftu', 'pbkdf2:100000:c3d4e5f60718293a4b5c6d7e8f90a1b2:1d1cbb1dd7e16a2a2d3c572fefba711e1c24c842a86a6b60417b30c1f693e387', 'Ni Komang Ayu Lestari, S.E', 'staff', 'Staf Tata Usaha & Panitia SPMB', '081337366202', 'KA'),
('usr-parent-1', 'ortu.wijaya@gmail.com', 'ortu.wijaya', 'pbkdf2:100000:d4e5f60718293a4b5c6d7e8f90a1b2c3:ef149c0ba47a7729de05eb7dda73b85d9c329b2b8d9b761ea7972c6ac941e0a0', 'Bapak Gede Wijaya', 'parent', 'Orang Tua Murid', '081999234567', 'GW'),
('usr-student-1', 'kadek.nadia@siswa.sdkatolikkarya.sch.id', 'nadia5a', 'pbkdf2:100000:e5f60718293a4b5c6d7e8f90a1b2c3d4:446344f96e12da6e89fda32b11b79c3e66ea0768421caff2116e75acfe72642b', 'Kadek Nadia Putri Wijaya', 'student', 'Murid Kelas 5A', '', 'KN'),
('usr-student-2', 'komang.bagus@siswa.sdkatolikkarya.sch.id', 'bagus4a', 'pbkdf2:100000:f60718293a4b5c6d7e8f90a1b2c3d4e5:7852ea0b6e6fef8b447b6a659216c1b48f2e3755f09c2c7bab9c435a53745db2', 'Komang Bagus Putra Wijaya', 'student', 'Murid Kelas 4A', '', 'KB');

-- 2. CLASSES
INSERT OR IGNORE INTO classes (id, name, grade_level, academic_year, homeroom_teacher_id) VALUES
('kelas-4a', 'Kelas 4A', 4, '2026/2027', 'usr-teacher-1'),
('kelas-5a', 'Kelas 5A', 5, '2026/2027', 'usr-teacher-1'),
('kelas-6a', 'Kelas 6A', 6, '2026/2027', 'usr-admin-1');

-- 3. STUDENTS
INSERT OR IGNORE INTO students (id, user_id, nis, nisn, full_name, class_id, gender, birth_date, extracurriculars) VALUES
('std-1', 'usr-student-1', '20220501', '0154829101', 'Kadek Nadia Putri Wijaya', 'kelas-5a', 'P', '2015-08-14', '["Gema Karya Junior (Marching Band)", "Coding & Literasi Digital", "Paduan Suara"]'),
('std-2', 'usr-student-2', '20230408', '0164829204', 'Komang Bagus Putra Wijaya', 'kelas-4a', 'L', '2016-11-02', '["Pramuka", "Futsal", "Komputer Kreatif"]'),
('std-3', NULL, '20220502', '0154829102', 'Putu Mahendra Kusuma', 'kelas-5a', 'L', '2015-04-21', '["Catur", "Coding & Literasi Digital"]'),
('std-4', NULL, '20220503', '0154829103', 'Ni Luh Clara Santi Dewi', 'kelas-5a', 'P', '2015-09-30', '["Tari Bali", "English Club"]'),
('std-5', NULL, '20220504', '0154829104', 'Yohanes Krisostomus Adi', 'kelas-5a', 'L', '2015-01-17', '["Gema Karya Junior (Marching Band)", "Bina Iman Anak"]'),
('std-6', NULL, '20210601', '0144829009', 'Maria Elisabeth Kartika', 'kelas-6a', 'P', '2014-07-09', '["Olimpiade Sains", "Paduan Suara"]');

-- 4. PARENT <-> STUDENT LINKS
INSERT OR IGNORE INTO parent_students (parent_user_id, student_id, relationship) VALUES
('usr-parent-1', 'std-1', 'Ayah'),
('usr-parent-1', 'std-2', 'Ayah');

-- 5. COURSES (LMS MATA PELAJARAN)
INSERT OR IGNORE INTO courses (id, code, title, description, class_id, teacher_id, category, cover_color) VALUES
('crs-mtk-5a', 'MTK-5A', 'Matematika Kreatif Kelas 5', 'Penguasaan operasi pecahan, bangun ruang, dan pemecahan masalah kontekstual berbasis Kurikulum Merdeka.', 'kelas-5a', 'usr-teacher-1', 'Wajib', '#1e3a8a'),
('crs-inf-5a', 'TIK-5A', 'Informatika & Literasi Digital', 'Program unggulan SDK TETRALOGI: pengenalan algoritma, pemrograman blok visual, keamanan berinternet, dan etika digital.', 'kelas-5a', 'usr-teacher-1', 'Teknologi', '#0f172a'),
('crs-ipas-5a', 'IPAS-5A', 'Ilmu Pengetahuan Alam & Sosial (IPAS)', 'Eksplorasi ekosistem, cahaya dan bunyi, serta harmoni sosial budaya Bali dan Nusantara.', 'kelas-5a', 'usr-teacher-1', 'Wajib', '#1d4ed8'),
('crs-pak-5a', 'PAK-5A', 'Pendidikan Agama Katolik & Karakter', 'Pembentukan iman dan empat pilar karakter SDK Karya Singaraja: Disiplin, Jujur, Terampil, dan Mandiri.', 'kelas-5a', 'usr-admin-1', 'Karakter', '#7c2d12'),
('crs-bind-5a', 'IND-5A', 'Bahasa Indonesia & Literasi', 'Membaca kritis, menulis cerita kreatif, dan keterampilan berbicara di depan umum.', 'kelas-5a', 'usr-teacher-1', 'Wajib', '#0f766e'),
('crs-mtk-4a', 'MTK-4A', 'Matematika Dasar Kelas 4', 'Bilangan cacah besar, pengukuran luas & volume, serta pola gambar dan bilangan.', 'kelas-4a', 'usr-teacher-1', 'Wajib', '#1e3a8a'),
('crs-inf-4a', 'TIK-4A', 'Komputer Kreatif & Etika Digital', 'Dasar mengetik 10 jari, membuat presentasi kreatif, dan pengenalan logika komputasional di Lab Komputer.', 'kelas-4a', 'usr-teacher-1', 'Teknologi', '#0f172a');

-- 6. LESSONS WITH INTERACTIVE QUIZZES
INSERT OR IGNORE INTO lessons (id, course_id, module_order, title, summary, content_markdown, duration_minutes, video_url, quiz_json) VALUES
('lsn-mtk-1', 'crs-mtk-5a', 1, 'Penjumlahan & Pengurangan Pecahan Berbeda Penyebut', 'Memahami KPK untuk menyamakan penyebut pecahan dan menerapkannya pada soal cerita sehari-hari.',
'### Tujuan Pembelajaran
Setelah mempelajari modul ini, murid mampu menyamakan penyebut dua pecahan menggunakan KPK serta menyelesaikan soal cerita secara mandiri dan teliti.

### Langkah Mudah Menjumlahkan Pecahan
1. **Cari KPK** dari kedua penyebut.
2. **Ubah pembilang** secara proporsional agar nilai pecahan tetap sama.
3. **Jumlahkan pembilang**, sedangkan penyebut tetap.
4. **Sederhanakan** hasil ke bentuk pecahan paling sederhana.

### Contoh Soal Kontekstual
Nadia memiliki 1/2 liter air minum dan mengisi lagi 1/3 liter sebelum latihan *marching band*. Berapa total air minum Nadia?
- KPK dari 2 dan 3 adalah **6**.
- 1/2 = 3/6 dan 1/3 = 2/6.
- Jumlah total = 3/6 + 2/6 = **5/6 liter**.

### Refleksi Karakter (Disiplin & Mandiri)
Periksa kembali langkah perhitunganmu satu per satu sebelum mengumpulkan latihan.', 25, '',
'[{"id":"q1","question":"Berapakah hasil dari 1/2 + 1/4?","options":["2/6","3/4","2/4","1/6"],"correctIndex":1,"explanation":"Samakan penyebut menjadi 4: 2/4 + 1/4 = 3/4."},{"id":"q2","question":"KPK dari penyebut 3 dan 4 adalah...","options":["7","10","12","16"],"correctIndex":2,"explanation":"Kelipatan 3 (3,6,9,12) dan 4 (4,8,12) bertemu pertama kali di 12."}]'),

('lsn-mtk-2', 'crs-mtk-5a', 2, 'Keliling dan Luas Bangun Datar Gabungan', 'Menghitung keliling dan luas gabungan persegi, persegi panjang, dan segitiga dari denah lapangan sekolah.',
'### Mengenal Bangun Datar Gabungan
Banyak benda di sekitar SDK Karya Singaraja berbentuk gabungan beberapa bangun datar, misalnya taman sekolah dan lapangan upacara.

### Strategi Penyelesaian
- **Pecah bangun** menjadi beberapa bangun sederhana (persegi, persegi panjang, atau segitiga).
- Hitung luas masing-masing bagian secara terpisah.
- **Jumlahkan semua luas** bagian tersebut.
- Untuk keliling, cukup jumlahkan seluruh **sisi luar** bangun saja!

### Latihan Singkat
Jika lapangan upacara berukuran panjang 24 m dan lebar 15 m, maka luasnya adalah `24 × 15 = 360 m²`.', 30, '',
'[{"id":"q1","question":"Sebuah taman berbentuk persegi panjang berukuran 10 m x 6 m. Berapakah luasnya?","options":["32 m²","60 m²","16 m²","40 m²"],"correctIndex":1,"explanation":"Luas persegi panjang = panjang × lebar = 10 × 6 = 60 m²."}]'),

('lsn-inf-1', 'crs-inf-5a', 1, 'Berpikir Komputasional & Algoritma Sehari-hari', 'Mengenal dekomposisi, pengenalan pola, dan langkah algoritma sebelum praktik pemrograman di Lab Komputer.',
'### Apa Itu Algoritma?
Algoritma adalah **urutan langkah logis dan terstruktur** untuk menyelesaikan suatu masalah. Tanpa sadar, kita menggunakan algoritma setiap hari, misalnya saat bersiap berangkat ke sekolah!

### 4 Pilar Berpikir Komputasional
1. **Dekomposisi**: Memecah masalah besar menjadi bagian-bagian kecil.
2. **Pengenalan Pola**: Melihat kesamaan dari beberapa masalah.
3. **Abstraksi**: Fokus pada informasi penting dan mengabaikan detail yang tidak relevan.
4. **Algoritma**: Menyusun langkah penyelesaian secara berurutan.

### Praktik Lab Komputer (40 Unit PC)
Pada pertemuan minggu ini di Laboratorium Komputer SDK Karya, kita akan menyusun algoritma animasi karakter menggunakan blok perintah visual.', 30, '',
'[{"id":"q1","question":"Memecah tugas besar menjadi langkah-langkah kecil disebut...","options":["Abstraksi","Dekomposisi","Simulasi","Enkripsi"],"correctIndex":1,"explanation":"Dekomposisi adalah teknik memecah masalah kompleks menjadi bagian kecil agar mudah diselesaikan."},{"id":"q2","question":"Urutan langkah logis untuk menyelesaikan masalah disebut...","options":["Algoritma","Hardware","Browser","Jaringan"],"correctIndex":0,"explanation":"Algoritma adalah rangkaian instruksi terurut untuk mencapai solusi."}]'),

('lsn-inf-2', 'crs-inf-5a', 2, 'Jadilah Pribadi Berkarakter di Era Digital', 'Etika berkomunikasi daring, menjaga privasi kata sandi, dan menangkal informasi hoaks sesuai nilai Jujur & Disiplin.',
'### Bijak & Cerdas Menggunakan Teknologi
Sejalan dengan semangat **SDK TETRALOGI** (*Terdepan dalam Karakter, Termapan dalam Teknologi*), murid SDK Karya tidak hanya mahir memakai komputer, tetapi juga berkarakter saat berinternet.

### 4 Aturan Emas Warga Digital SDK Karya
- **Jaga Privasi**: Jangan membagikan alamat rumah, nomor telepon, atau kata sandi kepada orang asing.
- **Saring Sebelum Sharing**: Pastikan kebenaran informasi sebelum meneruskannya.
- **Santun Berkomentar**: Gunakan bahasa yang ramah, sopan, dan menghargai sesama.
- **Disiplin Waktu Layar**: Seimbangkan waktu belajar digital, istirahat, dan bermain bersama keluarga.', 20, '',
'[{"id":"q1","question":"Manakah tindakan yang tepat untuk menjaga keamanan akun belajar?","options":["Membagikan kata sandi ke teman","Memakai kata sandi kuat dan merahasiakannya","Menulis kata sandi di papan tulis","Menggunakan 123456"],"correctIndex":1,"explanation":"Kata sandi bersifat rahasia dan harus cukup kuat agar akun tetap aman."}]'),

('lsn-ipas-1', 'crs-ipas-5a', 1, 'Cahaya, Sifatnya, dan Cara Mata Melihat', 'Memahami sifat cahaya merambat lurus, dapat dipantulkan, dibiaskan, dan diuraikan melalui eksperimen sederhana.',
'### Sifat-Sifat Cahaya
Cahaya sangat penting bagi kehidupan sehari-hari. Tanpa cahaya, mata kita tidak dapat melihat benda di sekitar.

### 4 Sifat Utama Cahaya
1. **Merambat lurus** — tampak saat sinar matahari masuk melalui jendela kelas.
2. **Dapat dipantulkan** — terjadi pada cermin datar.
3. **Dapat dibiaskan** — pensil di dalam gelas berisi air terlihat seperti patah.
4. **Dapat diuraikan** — terbentuknya pelangi setelah hujan di Singaraja.', 25, '',
'[{"id":"q1","question":"Pensil yang dimasukkan ke dalam gelas berisi air terlihat patah karena cahaya bersifat...","options":["Merambat lurus","Dapat dibiaskan","Diserap benda","Menembus benda gelap"],"correctIndex":1,"explanation":"Pembiasan cahaya terjadi ketika cahaya melewati dua medium berbeda kerapatannya (udara ke air)."}]'),

('lsn-pak-1', 'crs-pak-5a', 1, 'Meneladani Cinta Kasih & Persaudaraan Sejati', 'Menghidupi empat pilar karakter SDK Karya (Disiplin, Jujur, Terampil, Mandiri) dalam keluarga dan sekolah.',
'### Persaudaraan yang Inklusif
Sebagai bagian dari keluarga besar **Yayasan Insan Mandiri Denpasar**, kita dipanggil untuk saling mengasihi, menghormati perbedaan, dan peduli pada sesama.

### Wujud Nyata 4 Pilar Karakter Harian
- **Disiplin**: Datang tepat waktu, mengikuti upacara bendera dengan khidmat.
- **Jujur**: Mengerjakan Sumatif Akhir Semester tanpa mencontek.
- **Terampil**: Aktif mengembangkan bakat melalui 15 kegiatan ekstrakurikuler.
- **Mandiri**: Merapikan alat belajar sendiri dan berinisiatif menyelesaikan tugas tepat waktu.', 20, '',
'[{"id":"q1","question":"Mengerjakan ulangan dengan kemampuan sendiri mencerminkan pilar karakter...","options":["Jujur dan Mandiri","Terampil saja","Acuh tak acuh","Tergesa-gesa"],"correctIndex":0,"explanation":"Kejujuran akademik dan kemandirian adalah fondasi karakter murid SDK Karya."}]'),

('lsn-bind-1', 'crs-bind-5a', 1, 'Menulis Laporan Pengamatan Outing Class', 'Menyusun teks laporan hasil pengamatan yang runtut, menggunakan ejaan baku, dan kosakata yang kaya.',
'### Belajar dari Alam, Berkarya dari Pengalaman
Setelah mengikuti kegiatan *Outing Class*, kita dapat menuliskan pengalaman belajar menjadi laporan yang informatif.

### Struktur Laporan Pengamatan
1. **Judul Laporan** yang jelas dan menarik.
2. **Informasi Umum**: Waktu, lokasi, dan peserta kegiatan.
3. **Hasil Pengamatan**: Fakta yang dilihat, didengar, dan dipelajari secara berurutan.
4. **Kesimpulan & Kesan**: Nilai positif yang didapatkan dari kegiatan.', 25, '',
'[{"id":"q1","question":"Bagian awal teks laporan pengamatan biasanya memuat...","options":["Daftar belanja","Judul, waktu, dan lokasi pengamatan","Hanya tanda tangan","Teka-teki silang"],"correctIndex":1,"explanation":"Laporan pengamatan diawali informasi umum meliputi judul, waktu, dan lokasi."}]'),

('lsn-mtk4-1', 'crs-mtk-4a', 1, 'Bilangan Cacah Sampai 10.000 & Nilai Tempat', 'Membaca, menulis, dan membandingkan bilangan ribuan hingga puluh ribuan secara tepat.',
'### Memahami Nilai Tempat
Setiap angka dalam sebuah bilangan memiliki nilai tempat: **Ribuan, Ratusan, Puluhan, dan Satuan**.

Contoh: Bilangan **4.725** terdiri dari:
- 4 ribuan (4.000)
- 7 ratusan (700)
- 2 puluhan (20)
- 5 satuan (5)', 20, '',
'[{"id":"q1","question":"Pada bilangan 6.482, angka 4 menempati nilai tempat...","options":["Ribuan","Ratusan","Puluhan","Satuan"],"correctIndex":1,"explanation":"Angka 4 berada di posisi ratusan sehingga bernilai 400."}]');

-- 7. LESSON PROGRESS
INSERT OR IGNORE INTO lesson_progress (student_id, lesson_id, status, quiz_score, completed_at) VALUES
('std-1', 'lsn-mtk-1', 'completed', 100, '2026-11-24 09:30:00'),
('std-1', 'lsn-inf-1', 'completed', 100, '2026-11-26 10:15:00'),
('std-1', 'lsn-inf-2', 'completed', 100, '2026-11-28 14:20:00'),
('std-1', 'lsn-ipas-1', 'in_progress', NULL, NULL),
('std-1', 'lsn-pak-1', 'completed', 100, '2026-11-22 08:45:00'),
('std-2', 'lsn-mtk4-1', 'completed', 100, '2026-11-25 11:00:00');

-- 8. ASSIGNMENTS
INSERT OR IGNORE INTO assignments (id, course_id, title, instructions, due_date, max_score, assignment_type) VALUES
('asg-1', 'crs-mtk-5a', 'Latihan Soal Cerita Pecahan', 'Kerjakan 3 soal cerita penjumlahan dan pengurangan pecahan dari buku paket halaman 48. Tuliskan cara penyelesaian dengan langkah KPK secara lengkap.', '2026-12-10', 100, 'Tugas'),
('asg-2', 'crs-inf-5a', 'Proyek Mini: Poster Etika Digital SDK Karya', 'Rancang poin-poin utama poster kampanye "Kenali Dirimu, Jadilah Pribadi Berkarakter di Era Digital". Tuliskan judul, 4 pesan utama, dan contoh penerapannya di rumah.', '2026-12-12', 100, 'Proyek'),
('asg-3', 'crs-ipas-5a', 'Laporan Percobaan Pembiasan Cahaya', 'Lakukan percobaan gelas air dan pensil di rumah. Tuliskan pengamatanmu dan jelaskan mengapa pensil terlihat patah.', '2026-12-08', 100, 'Tugas'),
('asg-4', 'crs-bind-5a', 'Cerita Pengalaman Bulan Bahasa 2026', 'Tulis 2 paragraf refleksi kegiatan Lomba Bulan Bahasa 2026 di sekolah dengan memperhatikan tanda baca dan huruf kapital.', '2026-12-14', 100, 'Tugas'),
('asg-5', 'crs-mtk-4a', 'Latihan Nilai Tempat Bilangan Ribuan', 'Uraikan 5 bilangan ribuan yang diberikan guru ke dalam bentuk panjang dan urutkan dari yang terkecil.', '2026-12-11', 100, 'Tugas');

-- 9. SUBMISSIONS
INSERT OR IGNORE INTO submissions (id, assignment_id, student_id, answer_text, status, score, feedback, submitted_at, graded_at) VALUES
('sub-1', 'asg-1', 'std-1', '1) 1/2 + 2/5 = 5/10 + 4/10 = 9/10 meter pita. 2) 3/4 - 1/3 = 9/12 - 4/12 = 5/12 kg gula. 3) 2/3 + 1/6 = 4/6 + 1/6 = 5/6 liter air.', 'graded', 96, 'Luar biasa Nadia! Langkah mencari KPK sudah sangat rapi dan teliti.', '2026-12-02 15:20:00', '2026-12-03 08:15:00'),
('sub-2', 'asg-2', 'std-1', 'Judul: Cerdas & Berkarakter di Dunia Digital. 1. Gunakan bahasa santun saat chat. 2. Rahasiakan kata sandi akun belajar. 3. Cek kebenaran berita sebelum dibagikan. 4. Batasi waktu gawai maksimal 1 jam di luar jam belajar.', 'submitted', NULL, '', '2026-12-05 16:40:00', NULL),
('sub-3', 'asg-1', 'std-3', '1) 9/10 meter. 2) 5/12 kg. 3) 5/6 liter air.', 'submitted', NULL, '', '2026-12-05 14:10:00', NULL),
('sub-4', 'asg-5', 'std-2', '3.450 = 3000 + 400 + 50 + 0; 4.125 = 4000 + 100 + 20 + 5. Urutan dari terkecil: 2.890, 3.450, 4.125, 5.600, 7.210.', 'graded', 92, 'Bagus sekali Bagus! Pemahaman nilai tempat sudah sangat kuat.', '2026-12-04 17:00:00', '2026-12-05 09:00:00');

-- 10. ATTENDANCE
INSERT OR IGNORE INTO attendance (id, student_id, attendance_date, status, note, recorded_by) VALUES
('att-1', 'std-1', '2026-12-01', 'hadir', 'Tepat waktu', 'usr-teacher-1'),
('att-2', 'std-1', '2026-12-02', 'hadir', 'Aktif saat diskusi kelompok', 'usr-teacher-1'),
('att-3', 'std-1', '2026-12-03', 'hadir', 'Tepat waktu', 'usr-teacher-1'),
('att-4', 'std-1', '2026-12-04', 'hadir', 'Mengikuti latihan Marching Band', 'usr-teacher-1'),
('att-5', 'std-1', '2026-12-05', 'hadir', 'Tepat waktu', 'usr-teacher-1'),
('att-6', 'std-2', '2026-12-01', 'hadir', '', 'usr-teacher-1'),
('att-7', 'std-2', '2026-12-02', 'sakit', 'Surat izin orang tua (demam ringan)', 'usr-teacher-1'),
('att-8', 'std-2', '2026-12-03', 'hadir', 'Sudah sehat kembali', 'usr-teacher-1'),
('att-9', 'std-2', '2026-12-04', 'hadir', '', 'usr-teacher-1'),
('att-10', 'std-2', '2026-12-05', 'hadir', '', 'usr-teacher-1'),
('att-11', 'std-3', '2026-12-05', 'hadir', '', 'usr-teacher-1'),
('att-12', 'std-4', '2026-12-05', 'izin', 'Kegiatan keluarga', 'usr-teacher-1'),
('att-13', 'std-5', '2026-12-05', 'hadir', '', 'usr-teacher-1');

-- 11. PROGRESS REPORTS (RAPOR KURIKULUM MERDEKA & KARAKTER)
INSERT OR IGNORE INTO progress_reports (
  id, student_id, semester, academic_scores_json,
  character_disiplin, character_jujur, character_terampil, character_mandiri,
  character_notes, homeroom_notes, extracurricular_notes,
  attendance_hadir, attendance_sakit, attendance_izin, attendance_alpa,
  published, updated_by
) VALUES
(
  'rpt-std-1-2026g',
  'std-1',
  'Semester Ganjil 2026/2027',
  '[{"courseId":"crs-mtk-5a","subject":"Matematika","score":94,"predicate":"A","competencyNote":"Sangat mahir dalam operasi pecahan berbeda penyebut dan menyelesaikan soal cerita kontekstual dengan teliti."},{"courseId":"crs-inf-5a","subject":"Informatika & Literasi Digital","score":96,"predicate":"A","competencyNote":"Menunjukkan kreativitas tinggi dalam berpikir komputasional dan sangat bijak menerapkan etika digital."},{"courseId":"crs-ipas-5a","subject":"IPAS","score":90,"predicate":"A","competencyNote":"Mampu menjelaskan sifat cahaya dan melakukan pengamatan ilmiah dengan runtut."},{"courseId":"crs-bind-5a","subject":"Bahasa Indonesia","score":92,"predicate":"A","competencyNote":"Terampil menulis laporan pengamatan dan aktif pada kegiatan Bulan Bahasa 2026."},{"courseId":"crs-pak-5a","subject":"Pendidikan Agama Katolik & Budi Pekerti","score":95,"predicate":"A","competencyNote":"Meneladani semangat cinta kasih, peduli sesama, serta konsisten menunjukkan kejujuran."}]',
  95, 97, 94, 93,
  'Nadia secara konsisten menghidupi empat pilar karakter SDK Karya Singaraja. Sangat jujur saat evaluasi, disiplin hadir tepat waktu, dan menjadi teladan positif bagi teman sekelas.',
  'Pertahankan semangat belajar dan rasa ingin tahu yang tinggi! Kolaborasi yang baik antara Nadia, guru, dan orang tua sangat terlihat sepanjang Semester Ganjil ini.',
  'Gema Karya Junior (Sangat Baik — tampil memukau pada persiapan Buleleng Marching Festival 2026); Coding & Literasi Digital (Sangat Baik).',
  86, 1, 1, 0,
  1, 'usr-teacher-1'
),
(
  'rpt-std-2-2026g',
  'std-2',
  'Semester Ganjil 2026/2027',
  '[{"courseId":"crs-mtk-4a","subject":"Matematika","score":89,"predicate":"A","competencyNote":"Memahami nilai tempat bilangan cacah hingga 10.000 dengan sangat baik dan percaya diri berhitung."},{"courseId":"crs-inf-4a","subject":"Komputer Kreatif & Etika Digital","score":91,"predicate":"A","competencyNote":"Antusias saat praktik di Laboratorium Komputer serta tertib mengikuti instruksi guru."},{"courseId":"crs-bind-4a","subject":"Bahasa Indonesia","score":86,"predicate":"B","competencyNote":"Sudah mampu membaca pemahaman dengan baik; perlu terus dilatih menulis paragraf deskriptif secara lebih terstruktur."},{"courseId":"crs-pak-4a","subject":"Pendidikan Agama Katolik & Budi Pekerti","score":92,"predicate":"A","competencyNote":"Ramah terhadap semua teman, suka menolong, dan tekun berdoa sebelum pelajaran."}]',
  90, 93, 91, 87,
  'Bagus adalah murid yang ceria, jujur, dan terampil dalam kegiatan praktik. Kemandirian saat menyiapkan perlengkapan belajar terus meningkat pesat.',
  'Bagus menunjukkan perkembangan akademik dan sosial yang sangat positif. Mohon dukungan orang tua di rumah untuk rutin membaca cerita pendek 15 menit setiap hari.',
  'Pramuka (Sangat Baik); Futsal (Baik); Komputer Kreatif (Sangat Baik).',
  83, 3, 2, 0,
  1, 'usr-teacher-1'
);

-- 12. TEACHER <-> PARENT MESSAGES
INSERT OR IGNORE INTO teacher_parent_messages (id, student_id, sender_user_id, recipient_user_id, subject, body, is_read, created_at) VALUES
('msg-1', 'std-1', 'usr-teacher-1', 'usr-parent-1', 'Apresiasi Persiapan Buleleng Marching Festival & Sumatif', 'Selamat pagi Bapak Gede Wijaya. Kami menyampaikan terima kasih atas dukungan Bapak sehingga Nadia dapat mengikuti Sumatif Akhir Semester I sekaligus latihan Gema Karya Junior dengan sangat disiplin. Hasil latihan Matematika pecahannya juga mendapat nilai 96.', 0, '2026-12-04 10:30:00'),
('msg-2', 'std-2', 'usr-parent-1', 'usr-teacher-1', 'Konfirmasi Kondisi Kesehatan Bagus', 'Selamat pagi Pak Surya, terima kasih atas perhatiannya. Bagus sudah pulih sepenuhnya dan siap mengikuti kegiatan pembelajaran serta ekstrakurikuler Komputer Kreatif minggu ini.', 1, '2026-12-03 07:45:00');

-- 13. NEWS & SCHOOL ACTIVITIES (CLONED + ENRICHED FROM LIVE SITE)
INSERT OR IGNORE INTO news_posts (id, slug, title, category, excerpt, content, image_url, author_name, published_at, is_published) VALUES
('news-1', 'buleleng-marching-festival-2026', 'Gema Karya Junior SDK Karya Singaraja Tampil di Buleleng Marching Festival 2026', 'Kegiatan', 'Dengan semangat, satu hati, dan irama yang menyatukan, tim Gema Karya Junior SDK Karya Singaraja siap memeriahkan Titik Nol Singaraja.', 'Dengan semangat, satu hati, dan irama yang menyatukan, tim drumband kebanggaan Gema Karya Junior SDK Karya Singaraja tampil membawakan aransemen dinamis dalam ajang Buleleng Marching Festival 2026 di Titik Nol Singaraja.\n\nMelalui latihan rutin yang melatih kedisiplinan, kekompakan, dan kerja sama tim, para murid menunjukkan bahwa pengembangan bakat ekstrakurikuler berjalan selaras dengan pembentukan empat pilar karakter SDK Karya Singaraja: Disiplin, Jujur, Terampil, dan Mandiri.', 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/Hn5UUWcIEhC90xSc/img20260511070718.jpg-Wz69lpLR27uqFHVN.jpeg', 'Tim Humas SDK Karya', '2026-12-05', 1),
('news-2', 'bulan-bahasa-2026', 'SDK Karya Singaraja Gelar Lomba Menyambut Bulan Bahasa 2026, Tanamkan Semangat Literasi Sejak Dini', 'Berita', 'Beragam lomba literasi seperti membaca puisi, mendongeng, dan menulis kreatif digelar meriah untuk menumbuhkan kecintaan murid terhadap Bahasa Indonesia dan budaya literasi.', 'Dalam rangka menyemarakkan Bulan Bahasa 2026, SDK Karya Singaraja menyelenggarakan rangkaian lomba literasi bagi seluruh murid kelas 1 hingga kelas 6. Kegiatan ini bertujuan menumbuhkan minat baca, kemampuan berekspresi, dan rasa percaya diri sejak dini.\n\nKepala SDK Karya Singaraja, Putu Virma Andari Dewi, S.Pd, menegaskan bahwa literasi merupakan fondasi utama dalam mewujudkan visi sekolah yang cerdas, mandiri, dan berkarakter.', 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=753,fit=crop/Hn5UUWcIEhC90xSc/img-20260727-wa0021.jpg-5bFPYXuGexcD3buf.jpeg', 'Tim Humas SDK Karya', '2026-10-26', 1),
('news-3', 'prestasi-murid-berbagai-kompetisi', 'BANGGA! Murid SDK Karya Singaraja Raih Prestasi di Berbagai Ajang Kompetisi', 'Prestasi', 'Murid-murid SDK Karya Singaraja kembali mengharumkan nama sekolah dengan meraih piala dan penghargaan di bidang akademik, seni, serta olahraga tingkat kabupaten.', 'Prestasi murid adalah kebanggaan guru dan orang tua. Sepanjang semester ini, murid SDK Karya Singaraja berhasil meraih berbagai penghargaan pada kompetisi literasi, matematika, seni tari, dan olahraga.\n\nKeberhasilan ini merupakan buah dari pembinaan intensif oleh 22 tenaga pendidik profesional serta 15 program ekstrakurikuler pengembangan bakat yang tersedia di sekolah.', 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=516,fit=crop/Hn5UUWcIEhC90xSc/img-20260708-wa0031.jpg-okREVQ8tZ9JTvMh5.jpeg', 'Tim Humas SDK Karya', '2026-10-19', 1),
('news-4', 'outing-class-belajar-dari-alam', 'OUTING CLASS SDK Karya Singaraja: "Belajar dari Alam, Berkarya dari Pengalaman"', 'Kegiatan', 'Pembelajaran kontekstual di luar kelas mengajak murid mengamati alam secara langsung, berkolaborasi, dan menumbuhkan kepedulian terhadap lingkungan.', 'Melalui program Outing Class bertema "Belajar dari Alam, Berkarya dari Pengalaman", murid SDK Karya Singaraja diajak belajar secara interaktif di luar ruang kelas. Murid melakukan pengamatan ekosistem, kerja tim, dan menyusun laporan kreatif.\n\nKegiatan ini memperkuat implementasi Kurikulum Merdeka sekaligus menanamkan kecintaan terhadap ciptaan Tuhan dan kearifan lokal Bali.', 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=575,fit=crop/Hn5UUWcIEhC90xSc/20260427_081954-sd0CAo50Nx7R9nNq.jpg', 'Tim Humas SDK Karya', '2026-10-15', 1),
('news-5', 'pendidikan-nilai-karakter-era-digital', 'Pendidikan Nilai Karakter Kelas 5 & 6: Kenali Dirimu, Jadilah Pribadi Berkarakter di Era Digital', 'Pengumuman', 'Kegiatan pembinaan karakter khusus kelas 5 dan 6 membekali murid agar bijak, santun, dan bertanggung jawab dalam memanfaatkan teknologi digital.', 'SDK Karya Singaraja mengadakan kegiatan Pendidikan Nilai Karakter bagi murid Kelas 5 dan Kelas 6 dengan tema "Kenali Dirimu, Jadilah Pribadi yang Berkarakter di Era Digital".\n\nPara murid diajak mengenal potensi diri, menanamkan nilai Disiplin, Jujur, Terampil, dan Mandiri, serta mempraktikkan etika bermedia digital secara sehat sesuai branding SDK TETRALOGI.', 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=433,fit=crop/Hn5UUWcIEhC90xSc/20260720_081234-MjEfkYDoIEcI0fhc.jpg', 'Panitia Kesiswaan', '2026-11-22', 1);

-- 14. SAMPLE CONTACT & PPDB SUBMISSIONS FOR STAFF DASHBOARD
INSERT OR IGNORE INTO contact_inquiries (id, full_name, email, whatsapp, message, status, created_at) VALUES
('inq-1', 'Ibu Ni Made Ratna Sari', 'ratna.sari@gmail.com', '081236789012', 'Selamat siang, mohon informasi jadwal observasi dan persyaratan pendaftaran murid baru tahun ajaran 2027/2028 untuk jalur reguler.', 'baru', '2026-12-05 11:20:00');

INSERT OR IGNORE INTO ppdb_applications (id, student_name, nisn, birth_date, parent_name, parent_whatsapp, parent_email, track, previous_school, address, status, created_at) VALUES
('ppdb-1', 'Putu Devano Pratama', '0195512001', '2020-03-18', 'I Gede Arta Pratama', '081338112233', 'arta.pratama@gmail.com', 'Reguler', 'TK Katolik Karya Singaraja', 'Jl. Ahmad Yani No. 45, Singaraja, Buleleng', 'verifikasi', '2026-12-04 09:10:00');
