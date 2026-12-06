import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import app from '../src/worker/index.ts';
import { createLocalD1, initLocalDatabase } from './d1-sqlite-adapter.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const dbFile = path.join(rootDir, '.wrangler', 'local-dev.sqlite');

const { db, sqlite } = createLocalD1(dbFile);
initLocalDatabase(sqlite, rootDir);

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.json': 'application/json',
  '.ico': 'image/x-icon',
};

const env = {
  DB: db,
  ASSETS: {
    fetch: async (request: Request) => {
      const url = new URL(request.url);
      let filePath = path.join(distDir, url.pathname === '/' ? 'index.html' : url.pathname);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(distDir, 'index.html');
      }
      if (!fs.existsSync(filePath)) {
        return new Response('Run `npm run build` first.', { status: 404 });
      }
      const ext = path.extname(filePath);
      const body = fs.readFileSync(filePath);
      return new Response(body, {
        status: 200,
        headers: { 'content-type': MIME[ext] || 'application/octet-stream' },
      });
    },
  } as unknown as Fetcher,
  APP_NAME: 'SDK Karya Singaraja',
  SESSION_TTL_HOURS: '168',
};

const port = Number(process.env.PORT || 8787);

const server = http.createServer(async (req, res) => {
  try {
    const origin = `http://${req.headers.host || `127.0.0.1:${port}`}`;
    const url = new URL(req.url || '/', origin);
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    const bodyBuf = chunks.length ? Buffer.concat(chunks) : undefined;
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      if (v === undefined) continue;
      headers.set(k, Array.isArray(v) ? v.join(', ') : v);
    }

    const webReq = new Request(url.toString(), {
      method: req.method,
      headers,
      body: req.method && ['GET', 'HEAD'].includes(req.method) ? undefined : bodyBuf,
    });

    const webRes = await app.fetch(webReq, env);
    res.statusCode = webRes.status;
    webRes.headers.forEach((value, key) => {
      res.setHeader(key, value);
    });
    const out = Buffer.from(await webRes.arrayBuffer());
    res.end(out);
  } catch (err) {
    res.statusCode = 500;
    res.end(String(err));
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`SDK Karya Singaraja local server running at http://127.0.0.1:${port}`);
});
