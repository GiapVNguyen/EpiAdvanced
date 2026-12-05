import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const COURSE_ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT) || 8080;

// Strict allowlist of the 7 lecture PDFs (Weeks 6-12; excludes all research papers & docx files)
const PDF_MAP = {
  '/pdfs/week6.pdf': path.join(COURSE_ROOT, 'Week 6 - Interaction', 'Interaction2.pdf'),
  '/pdfs/week7.pdf': path.join(COURSE_ROOT, 'Week 7 - Stratification 1', 'Stratification and Adjustment I_v2.pdf'),
  '/pdfs/week8.pdf': path.join(COURSE_ROOT, 'Week 8 - Stratification 2', 'Week 8 - Stratification and Adjustment II_v2.pdf'),
  '/pdfs/week9.pdf': path.join(COURSE_ROOT, 'Week 9 - PAF', 'Nov_16_PAF.pdf'),
  '/pdfs/week10.pdf': path.join(COURSE_ROOT, 'Week 10 - Quality Assurance', 'ch8 quality control 2026.pdf'),
  '/pdfs/week11.pdf': path.join(COURSE_ROOT, 'Week 11 - 12', 'ch9 Communicating results of epi studies_2026.pdf'),
  '/pdfs/week12.pdf': path.join(COURSE_ROOT, 'Week 11 - 12', 'ch10. Epi Issues with Public Health Policy_2026.pdf'),
};

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
};

function serveFile(req, res, filePath, contentType) {
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stat.size,
      'Cache-Control': 'no-cache',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(filePath).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
  const pathname = decodeURIComponent(url.pathname);

  if (Object.hasOwn(PDF_MAP, pathname)) {
    serveFile(req, res, PDF_MAP[pathname], 'application/pdf');
    return;
  }

  const relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const resolved = path.resolve(__dirname, relativePath);

  // Prevent directory traversal outside study-hub
  if (!resolved.startsWith(__dirname + path.sep) && resolved !== __dirname) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  const ext = path.extname(resolved).toLowerCase();
  const mime = MIME_TYPES[ext] || 'application/octet-stream';
  serveFile(req, res, resolved, mime);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Advanced Epidemiology Study Hub running at http://localhost:${PORT}`);
});
