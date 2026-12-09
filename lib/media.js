// Finds optional photos/videos in /public/images. Drop a file with the
// right name there (webp, jpg or png) and the page uses it; until then the
// page shows a styled placeholder. Server-only (reads the file system).
import fs from 'node:fs';
import path from 'node:path';

const dir = path.join(process.cwd(), 'public', 'images');
// Photos uploaded in the admin (Media) live outside the code, in the data folder, and are
// served from /uploads. An upload with the same name wins over the file in public/images.
const uploads = path.join(process.env.GHR_DATA_DIR || path.join(process.cwd(), '.data'), 'uploads');

export function media(name, exts = ['webp', 'jpg', 'jpeg', 'png']) {
  for (const ext of exts) {
    const up = path.join(uploads, `${name}.${ext}`);
    if (fs.existsSync(up)) return `/uploads/${name}.${ext}?v=${Math.round(fs.statSync(up).mtimeMs)}`;
  }
  for (const ext of exts) {
    if (fs.existsSync(path.join(dir, `${name}.${ext}`))) return `/images/${name}.${ext}`;
  }
  return null;
}

// Where a /uploads/... or /images/... address is on disk.
const fileOf = (src) => {
  const clean = src.split('?')[0];
  return clean.startsWith('/uploads/') ? path.join(uploads, clean.slice(9)) : path.join(process.cwd(), 'public', clean);
};

export const video = (name) => media(name, ['mp4', 'webm']);

// Width and height of a picture in /public, read from the file header (PNG, JPEG, WebP),
// so <img> tags can state their size and the page does not shift while pictures load.
// Use as: <img src={src} {...mediaSize(src)} />. Returns {} when the size is unknown.
const sizes = new Map();
export function mediaSize(src) {
  if (!src || !src.startsWith('/')) return {};
  if (sizes.has(src)) return sizes.get(src);
  let out = {};
  try {
    const b = fs.readFileSync(fileOf(src));
    let w; let h;
    if (b.toString('ascii', 1, 4) === 'PNG') {
      w = b.readUInt32BE(16); h = b.readUInt32BE(20);
    } else if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
      const kind = b.toString('ascii', 12, 16);
      if (kind === 'VP8X') { w = 1 + b.readUIntLE(24, 3); h = 1 + b.readUIntLE(27, 3); }
      else if (kind === 'VP8 ') { w = b.readUInt16LE(26) & 0x3fff; h = b.readUInt16LE(28) & 0x3fff; }
      else if (kind === 'VP8L') { const n = b.readUInt32LE(21); w = 1 + (n & 0x3fff); h = 1 + ((n >> 14) & 0x3fff); }
    } else if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i < b.length - 9) {
        if (b[i] !== 0xff) { i += 1; continue; }
        const m = b[i + 1];
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) { h = b.readUInt16BE(i + 5); w = b.readUInt16BE(i + 7); break; }
        i += 2 + b.readUInt16BE(i + 2);
      }
    }
    if (w > 0 && h > 0) out = { width: w, height: h };
  } catch { /* unknown size: leave the attributes off */ }
  sizes.set(src, out);
  return out;
}

// Phone-size copy of a banner photo: /images/x.webp -> /images/x-sm.webp (960px wide)
// when that file exists, so phones do not download the full 1920px picture.
export function smallVariant(src) {
  if (!src || !src.startsWith('/images/')) return null;
  const sm = src.replace(/\.(webp|jpe?g|png)$/, '-sm.webp');
  return sm !== src && fs.existsSync(path.join(process.cwd(), 'public', sm)) ? sm : null;
}
