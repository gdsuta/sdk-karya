-- SDK Karya Singaraja — Portal Sekolah, Orang Tua & LMS (Cloudflare D1)
-- Migration 0001: Initial Schema

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('admin', 'teacher', 'staff', 'parent', 'student')),
  title TEXT NOT NULL DEFAULT '',
  phone TEXT DEFAULT '',
  avatar_initials TEXT NOT NULL DEFAULT 'SK',
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

CREATE TABLE IF NOT EXISTS classes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  grade_level INTEGER NOT NULL,
  academic_year TEXT NOT NULL DEFAULT '2026/2027',
  homeroom_teacher_id TEXT REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS students (
  id TEXT PRIMARY KEY,
  user_id TEXT UNIQUE REFERENCES users(id) ON DELETE SET NULL,
  nis TEXT UNIQUE NOT NULL,
  nisn TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  class_id TEXT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  gender TEXT NOT NULL CHECK(gender IN ('L', 'P')),
  birth_date TEXT DEFAULT '',
  extracurriculars TEXT NOT NULL DEFAULT '[]'
);

CREATE INDEX IF NOT EXISTS idx_students_class ON students(class_id);

CREATE TABLE IF NOT EXISTS parent_students (
  parent_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  relationship TEXT NOT NULL DEFAULT 'Orang Tua',
  PRIMARY KEY (parent_user_id, student_id)
);

CREATE TABLE IF NOT EXISTS courses (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  class_id TEXT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  teacher_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category TEXT NOT NULL DEFAULT 'Wajib',
  cover_color TEXT NOT NULL DEFAULT '#1e3a8a',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_courses_class ON courses(class_id);
CREATE INDEX IF NOT EXISTS idx_courses_teacher ON courses(teacher_id);

CREATE TABLE IF NOT EXISTS lessons (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  module_order INTEGER NOT NULL DEFAULT 1,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  content_markdown TEXT NOT NULL,
  duration_minutes INTEGER NOT NULL DEFAULT 25,
  video_url TEXT DEFAULT '',
  quiz_json TEXT DEFAULT '[]',
  published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_lessons_course ON lessons(course_id, module_order);

CREATE TABLE IF NOT EXISTS lesson_progress (
  student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK(status IN ('not_started', 'in_progress', 'completed')),
  quiz_score INTEGER,
  completed_at TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS assignments (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  instructions TEXT NOT NULL,
  due_date TEXT NOT NULL,
  max_score INTEGER NOT NULL DEFAULT 100,
  assignment_type TEXT NOT NULL DEFAULT 'Tugas' CHECK(assignment_type IN ('Tugas', 'Proyek', 'Kuis', 'Sumatif')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_assignments_course ON assignments(course_id);

CREATE TABLE IF NOT EXISTS submissions (
  id TEXT PRIMARY KEY,
  assignment_id TEXT NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
  student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  answer_text TEXT NOT NULL,
  attachment_url TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'submitted' CHECK(status IN ('submitted', 'graded', 'revision')),
  score INTEGER,
  feedback TEXT DEFAULT '',
  submitted_at TEXT NOT NULL DEFAULT (datetime('now')),
  graded_at TEXT,
  UNIQUE(assignment_id, student_id)
);

CREATE TABLE IF NOT EXISTS attendance (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  attendance_date TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('hadir', 'izin', 'sakit', 'alpa')),
  note TEXT DEFAULT '',
  recorded_by TEXT REFERENCES users(id) ON DELETE SET NULL,
  UNIQUE(student_id, attendance_date)
);

CREATE INDEX IF NOT EXISTS idx_attendance_student_date ON attendance(student_id, attendance_date);

CREATE TABLE IF NOT EXISTS progress_reports (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  semester TEXT NOT NULL,
  academic_scores_json TEXT NOT NULL DEFAULT '[]',
  character_disiplin INTEGER NOT NULL DEFAULT 90,
  character_jujur INTEGER NOT NULL DEFAULT 90,
  character_terampil INTEGER NOT NULL DEFAULT 90,
  character_mandiri INTEGER NOT NULL DEFAULT 90,
  character_notes TEXT NOT NULL DEFAULT '',
  homeroom_notes TEXT NOT NULL DEFAULT '',
  extracurricular_notes TEXT NOT NULL DEFAULT '',
  attendance_hadir INTEGER NOT NULL DEFAULT 0,
  attendance_sakit INTEGER NOT NULL DEFAULT 0,
  attendance_izin INTEGER NOT NULL DEFAULT 0,
  attendance_alpa INTEGER NOT NULL DEFAULT 0,
  published INTEGER NOT NULL DEFAULT 1,
  updated_by TEXT REFERENCES users(id) ON DELETE SET NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(student_id, semester)
);

CREATE TABLE IF NOT EXISTS teacher_parent_messages (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  sender_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  recipient_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  is_read INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_messages_recipient ON teacher_parent_messages(recipient_user_id, created_at);

CREATE TABLE IF NOT EXISTS news_posts (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Berita',
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT DEFAULT '',
  author_name TEXT NOT NULL DEFAULT 'Tim Humas SDK Karya',
  published_at TEXT NOT NULL,
  is_published INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS contact_inquiries (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'baru' CHECK(status IN ('baru', 'dibalas', 'selesai')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ppdb_applications (
  id TEXT PRIMARY KEY,
  student_name TEXT NOT NULL,
  nisn TEXT DEFAULT '',
  birth_date TEXT NOT NULL,
  parent_name TEXT NOT NULL,
  parent_whatsapp TEXT NOT NULL,
  parent_email TEXT NOT NULL,
  track TEXT NOT NULL DEFAULT 'Reguler',
  previous_school TEXT DEFAULT '',
  address TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'menunggu' CHECK(status IN ('menunggu', 'verifikasi', 'diterima', 'ditolak')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
