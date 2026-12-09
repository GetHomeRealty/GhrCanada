// Serves files uploaded in the admin (stored in the data folder, outside the code).
// Videos support Range requests, which browsers (Safari especially) need to play and seek.
import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { UPLOAD_DIR } from '@/lib/db';

const TYPES = { webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', svg: 'image/svg+xml', mp4: 'video/mp4', webm: 'video/webm', pdf: 'application/pdf' };

export async function GET(req, { params }) {
  const parts = (await params).path || [];
  const file = path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, ...parts);
  // Only files directly inside the uploads folder; no ../ tricks.
  if (path.dirname(file) !== UPLOAD_DIR || !fs.existsSync(/*turbopackIgnore: true*/ file)) return new Response('Not found', { status: 404 });
  const ext = path.extname(file).slice(1).toLowerCase();
  if (!TYPES[ext]) return new Response('Not found', { status: 404 });
  const size = fs.statSync(/*turbopackIgnore: true*/ file).size;
  const headers = {
    'Content-Type': TYPES[ext],
    'Accept-Ranges': 'bytes',
    // Addresses are unique (random names or ?v=<time>), so files can be cached for good.
    'Cache-Control': 'public, max-age=31536000, immutable',
    'X-Content-Type-Options': 'nosniff',
    ...(ext === 'svg' ? { 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'" } : {}),
  };

  const range = req.headers.get('range')?.match(/^bytes=(\d*)-(\d*)$/);
  if (range) {
    let start = range[1] === '' ? size - Number(range[2]) : Number(range[1]);
    let end = range[1] !== '' && range[2] !== '' ? Number(range[2]) : size - 1;
    if (range[1] === '') end = size - 1;
    if (Number.isNaN(start) || start < 0 || start >= size || end < start) {
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    }
    end = Math.min(end, size - 1);
    const stream = Readable.toWeb(fs.createReadStream(/*turbopackIgnore: true*/ file, { start, end }));
    return new Response(stream, { status: 206, headers: { ...headers, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1) } });
  }
  const stream = Readable.toWeb(fs.createReadStream(/*turbopackIgnore: true*/ file));
  return new Response(stream, { headers: { ...headers, 'Content-Length': String(size) } });
}
