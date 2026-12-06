import { Hono } from 'hono';
import type { AppBindings } from './types.ts';
import {
  buildClearSessionCookie,
  buildSessionCookie,
  generateSessionToken,
  getSessionUser,
  mapDbUser,
  parseCookie,
  SESSION_COOKIE_NAME,
  verifyPassword,
  type DbUserRow,
} from './auth.ts';
import { publicRoutes } from './routes/public.ts';
import { lmsRoutes } from './routes/lms.ts';
import { portalRoutes } from './routes/portal.ts';

const app = new Hono<AppBindings>();

// Attach session user on every /api request
app.use('/api/*', async (c, next) => {
  const user = await getSessionUser(c.env.DB, c.req.header('cookie'));
  c.set('user', user);
  await next();
});

// Health check
app.get('/api/health', async (c) => {
  const row = await c.env.DB.prepare('SELECT COUNT(*) AS users FROM users').first<{ users: number }>();
  return c.json({
    ok: true,
    app: c.env.APP_NAME || 'SDK Karya Singaraja',
    usersCount: Number(row?.users || 0),
    timestamp: new Date().toISOString(),
  });
});

// Authentication routes
app.get('/api/auth/me', (c) => {
  return c.json({ user: c.get('user') });
});

app.post('/api/auth/login', async (c) => {
  const body = await c.req.json<{ identifier?: string; password?: string }>();
  const identifier = body.identifier?.trim().toLowerCase() || '';
  const password = body.password || '';

  if (!identifier || !password) {
    return c.json({ error: 'Masukkan email/username dan kata sandi.' }, 400);
  }

  const row = await c.env.DB.prepare(
    `SELECT id, email, username, password_hash, full_name, role, title, phone, avatar_initials, is_active
     FROM users
     WHERE (LOWER(email) = ? OR LOWER(username) = ?) AND is_active = 1`
  )
    .bind(identifier, identifier)
    .first<DbUserRow>();

  if (!row) {
    return c.json({ error: 'Akun tidak ditemukan atau tidak aktif.' }, 401);
  }

  const valid = await verifyPassword(password, row.password_hash);
  if (!valid) {
    return c.json({ error: 'Kata sandi yang Anda masukkan salah.' }, 401);
  }

  const ttlHours = Number(c.env.SESSION_TTL_HOURS || '168');
  const maxAgeSeconds = ttlHours * 3600;
  const token = generateSessionToken();
  const expiresAt = new Date(Date.now() + maxAgeSeconds * 1000).toISOString().replace('T', ' ').slice(0, 19);

  await c.env.DB.prepare('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)')
    .bind(token, row.id, expiresAt)
    .run();

  const isSecure = new URL(c.req.url).protocol === 'https:';
  c.header('Set-Cookie', buildSessionCookie(token, maxAgeSeconds, isSecure));

  return c.json({ user: mapDbUser(row) });
});

app.post('/api/auth/logout', async (c) => {
  const token = parseCookie(c.req.header('cookie'), SESSION_COOKIE_NAME);
  if (token) {
    await c.env.DB.prepare('DELETE FROM sessions WHERE token = ?').bind(token).run();
  }
  const isSecure = new URL(c.req.url).protocol === 'https:';
  c.header('Set-Cookie', buildClearSessionCookie(isSecure));
  return c.json({ ok: true });
});

// Mount feature API routes
app.route('/api/public', publicRoutes);
app.route('/api/lms', lmsRoutes);
app.route('/api/portal', portalRoutes);

// 404 for unknown API paths
app.all('/api/*', (c) => c.json({ error: 'Endpoint API tidak ditemukan.' }, 404));

// Fallback to Cloudflare Workers Static Assets (SPA)
app.all('*', async (c) => {
  if (c.env.ASSETS) {
    return c.env.ASSETS.fetch(c.req.raw);
  }
  return c.text('SDK Karya Singaraja API Worker is running.', 200);
});

export default app;
