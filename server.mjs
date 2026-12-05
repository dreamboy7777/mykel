import http from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';

const root = resolve(process.cwd());
const port = Number(process.env.PORT || 4174);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8'
};

const server = http.createServer((req, res) => {
  try {
    const url = new URL(req.url || '/', 'http://localhost');
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === '/') pathname = '/index.html';
    let file = join(root, normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, ''));
    if (!file.startsWith(root)) {
      res.writeHead(403); res.end('Forbidden'); return;
    }
    if (!existsSync(file) || statSync(file).isDirectory()) {
      if (!extname(file)) file = join(root, 'index.html');
      else { res.writeHead(404); res.end('Not found'); return; }
    }
    const stat = statSync(file);
    res.writeHead(200, {
      'Content-Type': types[extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff'
    });
    createReadStream(file).pipe(res);
  } catch (err) {
    res.writeHead(500); res.end('Server fault');
    console.error(err);
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`EUPHORIA & ARCHIVE running at http://127.0.0.1:${port}`);
});
