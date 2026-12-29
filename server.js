const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const { buildGalleryManifest } = require('./scripts/gallery-manifest');

const ROOT_DIR = __dirname;
const HOST = process.env.HOST || '127.0.0.1';
const REQUESTED_PORT = process.env.PORT ? Number(process.env.PORT) : null;
const DEFAULT_PORT = 3000;
const MAX_PORT_ATTEMPTS = 20;

const SECTION_ROUTES = new Set([
  '/about',
  '/seva',
  '/honors',
  '/donate',
  '/festivals',
  '/committee',
  '/faq',
  '/contact',
]);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
};

/**
 * Resolve a request URL path safely inside ROOT_DIR, or return null if invalid.
 */
function resolveSafePath(rawUrl) {
  let pathname = '/';
  try {
    pathname = decodeURIComponent((rawUrl || '/').split('?')[0]);
  } catch {
    return null;
  }

  const relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const resolved = path.resolve(ROOT_DIR, relativePath);

  if (resolved !== ROOT_DIR && !resolved.startsWith(ROOT_DIR + path.sep)) {
    return null;
  }
  return resolved;
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const rawUrl = req.url || '/';
  const qIndex = rawUrl.indexOf('?');
  const reqPathname = qIndex >= 0 ? rawUrl.slice(0, qIndex) : rawUrl;
  const reqQuery = qIndex >= 0 ? rawUrl.slice(qIndex) : '';

  if (reqPathname === '/index.html') {
    res.writeHead(301, { Location: `/${reqQuery}` });
    res.end();
    return;
  }
  if (reqPathname === '/gallery.html') {
    res.writeHead(301, { Location: `/gallery${reqQuery}` });
    res.end();
    return;
  }
  if (reqPathname.length > 1 && reqPathname.endsWith('/')) {
    const trimmed = reqPathname.replace(/\/+$/, '');
    if (trimmed === '/gallery' || SECTION_ROUTES.has(trimmed)) {
      res.writeHead(301, { Location: `${trimmed}${reqQuery}` });
      res.end();
      return;
    }
  }

  if (reqPathname === '/gallery-manifest.json') {
    buildGalleryManifest(ROOT_DIR, (manifest) => {
      const payload = JSON.stringify(manifest);
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      if (req.method === 'HEAD') {
        res.end();
      } else {
        res.end(payload);
      }
    });
    return;
  }

  let routeUrl = rawUrl;
  if (SECTION_ROUTES.has(reqPathname)) {
    routeUrl = '/index.html';
  } else if (reqPathname === '/gallery') {
    routeUrl = '/gallery.html';
  }

  let filePath = resolveSafePath(routeUrl);
  if (!filePath) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (statErr, stats) => {
    if (!statErr && stats.isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        const status = readErr.code === 'ENOENT' ? 404 : 500;
        res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(status === 404 ? 'Not Found' : 'Internal Server Error');
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': contentType });
      if (req.method === 'HEAD') {
        res.end();
      } else {
        res.end(content);
      }
    });
  });
});

function startServer(port, attemptsLeft) {
  const onError = (err) => {
    if (err.code === 'EADDRINUSE' && REQUESTED_PORT === null && attemptsLeft > 0) {
      startServer(port + 1, attemptsLeft - 1);
      return;
    }
    console.error(`Failed to start server on ${HOST}:${port}:`, err.message);
    process.exit(1);
  };

  server.once('error', onError);
  server.listen(port, HOST, () => {
    server.removeListener('error', onError);
    console.log(`Hura Ba Gaushala server running at http://${HOST}:${port}`);
  });
}

startServer(REQUESTED_PORT ?? DEFAULT_PORT, MAX_PORT_ATTEMPTS);
