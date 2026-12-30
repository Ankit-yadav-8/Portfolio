import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;
const DIST_DIR = path.join(__dirname, 'dist');
const ROOT_DIR = fs.existsSync(path.join(DIST_DIR, 'index.html')) ? DIST_DIR : __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2'
};

const ASSET_EXTS = new Set(Object.keys(MIME_TYPES).filter((ext) => ext !== '.html'));

const server = http.createServer((req, res) => {
  let reqUrl = decodeURIComponent((req.url || '/').split('?')[0]);

  // Support /Portfolio base subpath cleanly
  if (reqUrl === '/Portfolio' || reqUrl === '/Portfolio/') {
    reqUrl = '/';
  } else if (reqUrl.startsWith('/Portfolio/')) {
    reqUrl = reqUrl.slice('/Portfolio'.length);
  }

  if (reqUrl === '/favicon.ico') {
    reqUrl = '/assets/favicon.svg';
  }

  const normalized = reqUrl === '/' ? '/index.html' : reqUrl;
  let filePath = path.join(ROOT_DIR, normalized);

  if (!filePath.startsWith(ROOT_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();

  fs.readFile(filePath, (err, content) => {
    if (err) {
      // SPA / clean route fallback to index.html for non-asset URLs
      if (err.code === 'ENOENT' && !ASSET_EXTS.has(ext)) {
        const fallbackIndex = path.join(ROOT_DIR, 'index.html');
        fs.readFile(fallbackIndex, (idxErr, idxContent) => {
          if (idxErr) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404 Not Found');
          } else {
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(idxContent);
          }
        });
        return;
      }

      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end(`Server Error: ${err.code}`);
      }
      return;
    }

    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🚀 Portfolio website running at:`);
  console.log(`   Local:   http://localhost:${PORT}`);
  console.log(`   Network: http://127.0.0.1:${PORT}\n`);
});
