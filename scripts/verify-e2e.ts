import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import app from '../src/worker/index.ts';
import { createLocalD1, initLocalDatabase } from './d1-sqlite-adapter.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const { db, sqlite } = createLocalD1(':memory:');
initLocalDatabase(sqlite, rootDir);

const env = {
  DB: db,
  ASSETS: {
    fetch: async () => new Response('<html>SPA OK</html>', { headers: { 'content-type': 'text/html' } }),
  } as unknown as Fetcher,
  APP_NAME: 'SDK Karya Singaraja',
  SESSION_TTL_HOURS: '168',
};

async function req(
  method: string,
  urlPath: string,
  options: { body?: unknown; cookie?: string } = {}
) {
  const headers: Record<string, string> = {};
  if (options.body !== undefined) headers['content-type'] = 'application/json';
  if (options.cookie) headers['cookie'] = options.cookie;

  const request = new Request(`http://127.0.0.1:8787${urlPath}`, {
    method,
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  const res = await app.fetch(request, env);
  const text = await res.text();
  let json: Record<string, unknown> = {};
  try {
    json = JSON.parse(text);
  } catch {
    json = { raw: text };
  }
  const setCookie = res.headers.get('set-cookie') || '';
  return { status: res.status, json, setCookie };
}

function extractSessionCookie(setCookie: string): string {
  return setCookie.split(';')[0] || '';
}

async function runTests() {
  console.log('=== SDK Karya Singaraja — End-to-End Worker + D1 Verification ===');

  // 1. Health check
  const health = await req('GET', '/api/health');
  assert.equal(health.status, 200);
  assert.equal(health.json.ok, true);
  assert.equal(health.json.usersCount, 6);
  console.log('✓ 1. Health & D1 Seed Verification (6 demo users ready)');

  // 2. Public News, Contact Form, PPDB Form
  const news = await req('GET', '/api/public/news');
  assert.equal(news.status, 200);
  assert.ok(Array.isArray(news.json.posts) && (news.json.posts as unknown[]).length >= 5);

  const contact = await req('POST', '/api/public/contact', {
    body: {
      fullName: 'Ibu Ketut Sari',
      email: 'ketut.sari@example.com',
      whatsapp: '081234567890',
      message: 'Mohon info jadwal kunjungan sekolah.',
    },
  });
  assert.equal(contact.status, 201);

  const ppdb = await req('POST', '/api/public/ppdb', {
    body: {
      studentName: 'Kadek Arya Putra',
      birthDate: '2020-05-12',
      parentName: 'Bapak Nyoman Putra',
      parentWhatsapp: '081299887766',
      parentEmail: 'nyoman@example.com',
      track: 'Reguler',
      address: 'Jl. Diponegoro No. 12, Singaraja',
    },
  });
  assert.equal(ppdb.status, 201);
  assert.ok(String(ppdb.json.registrationCode).startsWith('PPDB-2026-'));
  console.log('✓ 2. Public APIs (News, Contact Inquiry, PPDB Online Registration)');

  // 3. Auth failure + Student login + LMS + Interactive Quiz + Assignment Submit
  const badLogin = await req('POST', '/api/auth/login', {
    body: {
      identifier: 'nadia5a',
      password: 'WrongPassword',
    },
  });
  assert.equal(badLogin.status, 401);

  const studentLogin = await req('POST', '/api/auth/login', {
    body: {
      identifier: 'nadia5a',
      password: 'Karya2026!',
    },
  });
  assert.equal(studentLogin.status, 200);
  const studentCookie = extractSessionCookie(studentLogin.setCookie);
  assert.ok(studentCookie.startsWith('sdk_karya_session='));

  const studentCourses = await req('GET', '/api/lms/courses', { cookie: studentCookie });
  assert.equal(studentCourses.status, 200);
  assert.ok((studentCourses.json.courses as unknown[]).length >= 5);

  const quizRes = await req('POST', '/api/lms/lessons/lsn-mtk-1/progress', {
    cookie: studentCookie,
    body: { status: 'completed', answers: [1, 2] },
  });
  assert.equal(quizRes.status, 200);
  assert.equal(quizRes.json.quizScore, 100);

  const subRes = await req('POST', '/api/lms/assignments/asg-3/submit', {
    cookie: studentCookie,
    body: { answerText: 'Pensil terlihat patah karena pembiasan cahaya dari udara ke air.' },
  });
  assert.equal(subRes.status, 201);
  console.log('✓ 3. Student Auth, LMS Courses, Auto-Graded Quiz (100/100), & Assignment Submit');

  // 4. Parent login (multi-child overview, progress report, attendance, teacher message)
  const parentLogin = await req('POST', '/api/auth/login', {
    body: {
      identifier: 'ortu.wijaya',
      password: 'Karya2026!',
    },
  });
  assert.equal(parentLogin.status, 200);
  const parentCookie = extractSessionCookie(parentLogin.setCookie);

  const parentOv = await req('GET', '/api/portal/overview', { cookie: parentCookie });
  assert.equal(parentOv.status, 200);
  assert.equal((parentOv.json.children as unknown[]).length, 2);

  const parentReports = await req('GET', '/api/portal/progress-reports?studentId=std-1', {
    cookie: parentCookie,
  });
  assert.equal(parentReports.status, 200);
  assert.equal((parentReports.json.reports as unknown[]).length, 1);

  const parentMsg = await req('POST', '/api/portal/messages', {
    cookie: parentCookie,
    body: {
      studentId: 'std-1',
      recipientUserId: 'usr-teacher-1',
      subject: 'Terima kasih atas bimbingannya',
      body: 'Nadia sangat senang mengikuti modul Informatika di LMS.',
    },
  });
  assert.equal(parentMsg.status, 201);
  console.log('✓ 4. Parent Auth, Multi-Child Overview (2 anak), Progress Report, & Messaging');

  // 5. Teacher login (overview, grading, batch attendance, report edit, CMS news)
  const teacherLogin = await req('POST', '/api/auth/login', {
    body: {
      identifier: 'guru5a',
      password: 'Karya2026!',
    },
  });
  assert.equal(teacherLogin.status, 200);
  const teacherCookie = extractSessionCookie(teacherLogin.setCookie);

  const subsList = await req('GET', '/api/lms/submissions', { cookie: teacherCookie });
  assert.equal(subsList.status, 200);
  const pendingSub = (subsList.json.submissions as { id: string; status: string }[]).find(
    (s) => s.status === 'submitted'
  );
  assert.ok(pendingSub);

  const gradeRes = await req('PUT', `/api/lms/submissions/${pendingSub.id}/grade`, {
    cookie: teacherCookie,
    body: { score: 95, feedback: 'Sangat baik dan kreatif!', status: 'graded' },
  });
  assert.equal(gradeRes.status, 200);

  const attRes = await req('POST', '/api/portal/attendance', {
    cookie: teacherCookie,
    body: {
      date: '2026-12-06',
      records: [
        { studentId: 'std-1', status: 'hadir', note: 'Tepat waktu' },
        { studentId: 'std-3', status: 'hadir', note: '' },
      ],
    },
  });
  assert.equal(attRes.status, 200);

  const cmsNews = await req('POST', '/api/portal/cms/news', {
    cookie: teacherCookie,
    body: {
      title: 'Peluncuran Portal Belajar Digital SDK TETRALOGI 2026',
      category: 'Pengumuman',
      content: 'Portal LMS dan Rapor Perkembangan Digital resmi dapat diakses oleh seluruh keluarga besar SDK Karya Singaraja.',
    },
  });
  assert.equal(cmsNews.status, 201);

  const updatedNews = await req('GET', '/api/public/news');
  assert.ok((updatedNews.json.posts as unknown[]).length >= 6);
  console.log('✓ 5. Teacher Auth, Submission Grading, Batch Attendance, & Live News CMS');

  // 6. RBAC protection (parent cannot access teacher CMS)
  const forbidden = await req('GET', '/api/portal/cms/ppdb', { cookie: parentCookie });
  assert.equal(forbidden.status, 403);
  console.log('✓ 6. RBAC Enforcement (Parent blocked from Staff/Teacher PPDB CMS -> 403)');

  console.log('\nALL END-TO-END TESTS PASSED SUCCESSFULLY!');
}

runTests().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
