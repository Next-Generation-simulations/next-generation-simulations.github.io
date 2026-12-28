#!/usr/bin/env node
/**
 * Zero-dependency static file server for the NextGeneration Simulations site.
 *
 *   node server.mjs            → http://localhost:4173
 *   PORT=8080 node server.mjs  → http://localhost:8080
 */
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)));
const PORT = Number(process.env.PORT) || 4173;
const HOST = process.env.HOST || '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.webmanifest': 'application/manifest+json'
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff', ...headers });
  res.end(body);
}

function resolvePath(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return null;
  }
  if (decoded.includes('\0')) return null;
  const cleaned = normalize(decoded).replace(/^([/\\])+/, '');
  const full = resolve(ROOT, cleaned);
  if (full !== ROOT && !full.startsWith(ROOT + sep)) return null;
  return full;
}

const server = createServer((req, res) => {
  if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) {
    return send(res, 405, 'Method Not Allowed', { Allow: 'GET, HEAD' });
  }
  let pathname;
  try {
    pathname = new URL(req.url, `http://${req.headers.host || 'localhost'}`).pathname;
  } catch {
    return send(res, 400, 'Bad Request');
  }

  let file = resolvePath(pathname);
  if (!file) return send(res, 400, 'Bad Request');

  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) {
    // Pretty URLs such as /aircraft → /aircraft.html (not needed for the single page, kept for convenience).
    const htmlCandidate = `${file}.html`;
    if (existsSync(htmlCandidate) && statSync(htmlCandidate).isFile()) file = htmlCandidate;
    else return send(res, 404, '404 — Not Found');
  }

  let stat;
  try {
    stat = statSync(file);
  } catch {
    return send(res, 404, '404 — Not Found');
  }
  if (!stat.isFile()) return send(res, 404, '404 — Not Found');

  const ext = extname(file).toLowerCase();
  const type = MIME[ext] || 'application/octet-stream';
  const isMedia = ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.woff2', '.woff', '.ico'].includes(ext);
  const headers = {
    'Content-Type': type,
    'Content-Length': stat.size,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    // Source files always revalidate so edits show up on refresh; heavy media can be cached.
    'Cache-Control': isMedia ? 'public, max-age=86400, must-revalidate' : 'no-cache'
  };

  if (req.method === 'HEAD') {
    res.writeHead(200, headers);
    return res.end();
  }

  res.writeHead(200, headers);
  const stream = createReadStream(file);
  stream.on('error', () => { if (!res.headersSent) send(res, 500, 'Internal Server Error'); else res.destroy(); });
  stream.pipe(res);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Try: PORT=4174 node server.mjs`);
  } else {
    console.error(err);
  }
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`\n  NextGeneration Simulations\n  → http://localhost:${PORT}\n  Serving ${ROOT}\n  Ctrl+C to stop\n`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
