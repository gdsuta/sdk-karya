import { Hono } from 'hono';
import type { AppBindings } from '../types.ts';
import { generateId } from '../auth.ts';

export const publicRoutes = new Hono<AppBindings>();

publicRoutes.get('/news', async (c) => {
  const category = c.req.query('category');
  let query = `SELECT id, slug, title, category, excerpt, content, image_url, author_name, published_at, is_published
               FROM news_posts WHERE is_published = 1`;
  const params: string[] = [];

  if (category && category !== 'Semua') {
    query += ` AND category = ?`;
    params.push(category);
  }
  query += ` ORDER BY published_at DESC`;

  const stmt = c.env.DB.prepare(query);
  const { results } = params.length ? await stmt.bind(...params).all() : await stmt.all();

  const posts = (results || []).map((r: Record<string, unknown>) => ({
    id: r.id,
    slug: r.slug,
    title: r.title,
    category: r.category,
    excerpt: r.excerpt,
    content: r.content,
    imageUrl: r.image_url,
    authorName: r.author_name,
    publishedAt: r.published_at,
    isPublished: Boolean(r.is_published),
  }));

  return c.json({ posts });
});

publicRoutes.get('/news/:slug', async (c) => {
  const slug = c.req.param('slug');
  const row = await c.env.DB.prepare(
    `SELECT id, slug, title, category, excerpt, content, image_url, author_name, published_at, is_published
     FROM news_posts WHERE slug = ? AND is_published = 1`
  )
    .bind(slug)
    .first<Record<string, unknown>>();

  if (!row) {
    return c.json({ error: 'Berita tidak ditemukan' }, 404);
  }

  return c.json({
    post: {
      id: row.id,
      slug: row.slug,
      title: row.title,
      category: row.category,
      excerpt: row.excerpt,
      content: row.content,
      imageUrl: row.image_url,
      authorName: row.author_name,
      publishedAt: row.published_at,
      isPublished: Boolean(row.is_published),
    },
  });
});

publicRoutes.post('/contact', async (c) => {
  const body = await c.req.json<{
    fullName?: string;
    email?: string;
    whatsapp?: string;
    message?: string;
  }>();

  const fullName = body.fullName?.trim() || '';
  const email = body.email?.trim() || '';
  const whatsapp = body.whatsapp?.trim() || '';
  const message = body.message?.trim() || '';

  if (!fullName || !email || !whatsapp || !message) {
    return c.json({ error: 'Mohon lengkapi semua kolom wajib.' }, 400);
  }

  const id = generateId('inq');
  await c.env.DB.prepare(
    `INSERT INTO contact_inquiries (id, full_name, email, whatsapp, message, status)
     VALUES (?, ?, ?, ?, ?, 'baru')`
  )
    .bind(id, fullName, email, whatsapp, message)
    .run();

  return c.json({
    ok: true,
    id,
    message: 'Terima kasih! Pesan Anda telah diterima oleh Tata Usaha & Humas SDK Karya Singaraja.',
  }, 201);
});

publicRoutes.post('/ppdb', async (c) => {
  const body = await c.req.json<{
    studentName?: string;
    nisn?: string;
    birthDate?: string;
    parentName?: string;
    parentWhatsapp?: string;
    parentEmail?: string;
    track?: string;
    previousSchool?: string;
    address?: string;
  }>();

  const studentName = body.studentName?.trim() || '';
  const birthDate = body.birthDate?.trim() || '';
  const parentName = body.parentName?.trim() || '';
  const parentWhatsapp = body.parentWhatsapp?.trim() || '';
  const parentEmail = body.parentEmail?.trim() || '';
  const address = body.address?.trim() || '';

  if (!studentName || !birthDate || !parentName || !parentWhatsapp || !parentEmail || !address) {
    return c.json({ error: 'Mohon lengkapi seluruh data pendaftaran wajib.' }, 400);
  }

  const id = generateId('ppdb');
  const registrationCode = `PPDB-2026-${id.slice(-6).toUpperCase()}`;

  await c.env.DB.prepare(
    `INSERT INTO ppdb_applications
     (id, student_name, nisn, birth_date, parent_name, parent_whatsapp, parent_email, track, previous_school, address, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'menunggu')`
  )
    .bind(
      id,
      studentName,
      body.nisn?.trim() || '',
      birthDate,
      parentName,
      parentWhatsapp,
      parentEmail,
      body.track?.trim() || 'Reguler',
      body.previousSchool?.trim() || '',
      address
    )
    .run();

  return c.json({
    ok: true,
    id,
    registrationCode,
    message: `Pendaftaran PPDB berhasil dicatat dengan kode ${registrationCode}. Panitia SPMB akan segera menghubungi Anda melalui WhatsApp.`,
  }, 201);
});
