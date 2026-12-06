export type UserRole = 'admin' | 'teacher' | 'staff' | 'parent' | 'student';

export interface AuthUser {
  id: string;
  email: string;
  username: string;
  fullName: string;
  role: UserRole;
  title: string;
  phone: string;
  avatarInitials: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AcademicScoreItem {
  courseId: string;
  subject: string;
  score: number;
  predicate: 'A' | 'B' | 'C' | 'D';
  competencyNote: string;
}

export interface StudentSummary {
  id: string;
  nis: string;
  nisn: string;
  fullName: string;
  classId: string;
  className: string;
  gradeLevel: number;
  gender: 'L' | 'P';
  birthDate: string;
  extracurriculars: string[];
  homeroomTeacherName?: string;
  homeroomTeacherId?: string;
}

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  description: string;
  classId: string;
  className: string;
  teacherId: string;
  teacherName: string;
  category: string;
  coverColor: string;
  lessonCount: number;
  completedLessons?: number;
  assignmentCount: number;
}

export interface LessonItem {
  id: string;
  courseId: string;
  moduleOrder: number;
  title: string;
  summary: string;
  contentMarkdown: string;
  durationMinutes: number;
  videoUrl: string;
  quiz: QuizQuestion[];
  published: boolean;
  progressStatus?: 'not_started' | 'in_progress' | 'completed';
  quizScore?: number | null;
}

export interface AssignmentItem {
  id: string;
  courseId: string;
  courseTitle?: string;
  title: string;
  instructions: string;
  dueDate: string;
  maxScore: number;
  assignmentType: 'Tugas' | 'Proyek' | 'Kuis' | 'Sumatif';
  submission?: {
    id: string;
    answerText: string;
    attachmentUrl: string;
    status: 'submitted' | 'graded' | 'revision';
    score: number | null;
    feedback: string;
    submittedAt: string;
    gradedAt: string | null;
  } | null;
}

export interface ProgressReportItem {
  id: string;
  studentId: string;
  studentName?: string;
  nis?: string;
  nisn?: string;
  className?: string;
  homeroomTeacherName?: string;
  semester: string;
  academicScores: AcademicScoreItem[];
  characterDisiplin: number;
  characterJujur: number;
  characterTerampil: number;
  characterMandiri: number;
  characterNotes: string;
  homeroomNotes: string;
  extracurricularNotes: string;
  attendanceHadir: number;
  attendanceSakit: number;
  attendanceIzin: number;
  attendanceAlpa: number;
  published: boolean;
  updatedAt: string;
}

export interface MessageItem {
  id: string;
  studentId: string;
  studentName: string;
  senderUserId: string;
  senderName: string;
  senderRole: UserRole;
  recipientUserId: string;
  recipientName: string;
  subject: string;
  body: string;
  isRead: boolean;
  createdAt: string;
}

export interface NewsPostItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  authorName: string;
  publishedAt: string;
  isPublished: boolean;
}
