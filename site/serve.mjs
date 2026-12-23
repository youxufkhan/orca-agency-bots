// Local preview of site/dist under the same base path GitHub Pages uses.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

export const BASE = '/orca-agency-bots/';
const dist = path.join(import.meta.dirname, 'dist');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };

export function serve(port = 4173) {
  return http.createServer((req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (pathname === '/' || pathname === BASE.slice(0, -1)) return res.writeHead(302, { location: BASE }).end();
    let file = pathname.startsWith(BASE) ? path.join(dist, pathname.slice(BASE.length)) : '';
    if (file && pathname.endsWith('/')) file = path.join(file, 'index.html');
    const found = file.startsWith(dist) && fs.existsSync(file) && fs.statSync(file).isFile();
    if (!found) file = path.join(dist, '404.html');
    res.writeHead(found ? 200 : 404, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  }).listen(port, '127.0.0.1');
}

if (process.argv[1] === import.meta.filename) {
  serve(Number(process.env.PORT) || 4173);
  console.log(`http://127.0.0.1:${Number(process.env.PORT) || 4173}${BASE}`);
}
