// Saving pictures uploaded in the admin. Files go to the data folder (UPLOAD_DIR) and are
// served from /uploads; media(name) in lib/media.js finds them. Server-only.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { UPLOAD_DIR } from '../db';

const MAX = 15 * 1024 * 1024;
const EXTS = ['webp', 'jpg', 'jpeg', 'png', 'gif', 'mp4', 'webm'];
const VIDEO_MAX = 90 * 1024 * 1024;

// Real file type from the first bytes (the browser's own label is not trusted).
function sniff(b) {
  if (b[0] === 0x89 && b.toString('ascii', 1, 4) === 'PNG') return 'png';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  if (b.toString('ascii', 0, 4) === 'GIF8') return 'gif';
  return null;
}

export const safeName = (name) => String(name || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);

// Save `file` (a File from a form) as <name>.<ext>, replacing any older copy of that name.
// Returns the public address, or throws an Error with a message for the user.
export async function saveUpload(name, file) {
  const base = safeName(name);
  if (!base) throw new Error('Missing picture name.');
  if (!file || typeof file.arrayBuffer !== 'function' || file.size === 0) return null;
  if (file.size > MAX) throw new Error('That picture is larger than 15 MB. Please use a smaller one.');
  const buf = Buffer.from(await file.arrayBuffer());
  const ext = sniff(buf);
  if (!ext) throw new Error('Please upload a JPG, PNG, WebP or GIF picture.');
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  removeUpload(base);
  const target = path.join(UPLOAD_DIR, `${base}.${ext}`);
  fs.writeFileSync(target, buf);
  return `/uploads/${base}.${ext}?v=${Date.now()}`;
}

// A review video (MP4/MOV from a phone, or WebM). Checked by its first bytes, saved under a random name.
export async function saveVideoUpload(prefix, file) {
  if (!file || typeof file.arrayBuffer !== 'function' || file.size === 0) return null;
  if (file.size > VIDEO_MAX) throw new Error('That video is larger than 90 MB. Please trim it or export a smaller copy.');
  const buf = Buffer.from(await file.arrayBuffer());
  const isMp4 = buf.toString('ascii', 4, 8) === 'ftyp'; // MP4 and iPhone MOV
  const isWebm = buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3;
  if (!isMp4 && !isWebm) throw new Error('Please upload an MP4, MOV or WebM video.');
  const name = `${safeName(prefix)}-${crypto.randomUUID().slice(0, 8)}.${isWebm ? 'webm' : 'mp4'}`;
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  fs.writeFileSync(path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, name), buf);
  return `/uploads/${name}`;
}

// A floor plan: a picture (JPG, PNG, WebP) or a PDF, saved under a random name.
const PLAN_MAX = 20 * 1024 * 1024;
export async function savePlanUpload(prefix, file) {
  if (!file || typeof file.arrayBuffer !== 'function' || file.size === 0) return null;
  if (file.size > PLAN_MAX) throw new Error('That floor plan is larger than 20 MB. Please use a smaller file.');
  const buf = Buffer.from(await file.arrayBuffer());
  const ext = buf.toString('ascii', 0, 5) === '%PDF-' ? 'pdf' : sniff(buf);
  if (!ext || ext === 'gif') throw new Error('Please upload the floor plan as a PDF, JPG, PNG or WebP file.');
  const name = `${safeName(prefix)}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  fs.writeFileSync(path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, name), buf);
  return `/uploads/${name}`;
}

// Delete a file saved with one of the loose helpers, given its /uploads/... address.
export function removeLooseUpload(src) {
  const file = String(src || '').match(/^\/uploads\/([a-z0-9-]+\.(?:webp|jpg|jpeg|png|gif|mp4|webm|pdf))/)?.[1];
  if (!file) return;
  const f = path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, file);
  if (fs.existsSync(/*turbopackIgnore: true*/ f)) fs.unlinkSync(/*turbopackIgnore: true*/ f);
}

// A one-off picture (e.g. a review photo) under a random name.
export async function saveLooseUpload(prefix, file) {
  return saveUpload(`${safeName(prefix)}-${crypto.randomUUID().slice(0, 8)}`, file);
}

export function removeUpload(name) {
  const base = safeName(name);
  for (const ext of EXTS) {
    const f = path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, `${base}.${ext}`);
    if (fs.existsSync(/*turbopackIgnore: true*/ f)) fs.unlinkSync(/*turbopackIgnore: true*/ f);
  }
}

export function listUploads() {
  if (!fs.existsSync(UPLOAD_DIR)) return [];
  return fs.readdirSync(UPLOAD_DIR)
    .filter((f) => EXTS.includes(path.extname(f).slice(1).toLowerCase()))
    .map((f) => {
      const st = fs.statSync(path.join(UPLOAD_DIR, f));
      return { file: f, name: f.replace(/\.[^.]+$/, ''), size: st.size, at: st.mtime, src: `/uploads/${f}?v=${Math.round(st.mtimeMs)}` };
    })
    .sort((a, b) => b.at - a.at);
}
