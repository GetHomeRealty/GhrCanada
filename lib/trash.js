// Admin > Trash. Deleting a content item, a lead or a picture moves it here instead of
// removing it, so it can be restored. Items older than KEEP_DAYS are removed for good
// automatically (checked whenever something is deleted or the Trash page opens).
// Server-only.
import fs from 'node:fs';
import path from 'node:path';
import { getDb, logActivity, UPLOAD_DIR } from './db';

export const KEEP_DAYS = 30;
// Trashed pictures sit in a sub-folder: /uploads/... only serves files directly in UPLOAD_DIR.
const TRASH_DIR = path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, '.trash');
const EXTS = ['webp', 'jpg', 'jpeg', 'png', 'gif', 'mp4', 'webm'];

let ready = false;
function db() {
  const d = getDb();
  if (!ready) {
    d.exec(`CREATE TABLE IF NOT EXISTS trash (
      id INTEGER PRIMARY KEY,
      kind TEXT NOT NULL,          -- item | lead | media
      collection TEXT,             -- for items
      ref TEXT NOT NULL,           -- item id, lead id or picture name
      label TEXT,
      data TEXT,                   -- the full row, to put back on restore
      deleted_at TEXT NOT NULL DEFAULT (datetime('now')),
      deleted_by TEXT
    )`);
    ready = true;
  }
  return d;
}

// Files owned by one item: uploaded review videos and floor plans ({ title, file }).
const looseFiles = (data) => Object.values(data || {})
  .map((v) => (v && typeof v === 'object' ? v.file : v))
  .filter((v) => typeof v === 'string' && /^\/uploads\/[a-z0-9-]+\.(mp4|webm|pdf|webp|jpg|jpeg|png)$/.test(v) && (/\.(mp4|webm)$/.test(v) || /-plan-/.test(v)));

// ---------- move to trash ----------
export function trashItem(collection, id, label, user) {
  const d = db();
  const row = d.prepare('SELECT * FROM items WHERE collection = ? AND id = ?').get(collection, String(id));
  if (!row) return;
  d.exec('BEGIN');
  d.prepare('INSERT INTO trash (kind, collection, ref, label, data, deleted_by) VALUES (?, ?, ?, ?, ?, ?)')
    .run('item', collection, String(id), label || String(id), JSON.stringify(row), user || null);
  d.prepare('DELETE FROM items WHERE collection = ? AND id = ?').run(collection, String(id));
  d.exec('COMMIT');
  logActivity(user, 'moved to trash', `${collection}/${id}`);
  purgeOld();
}

export function trashLead(id, user) {
  const d = db();
  const row = d.prepare('SELECT * FROM leads WHERE id = ?').get(String(id));
  if (!row) return;
  d.exec('BEGIN');
  d.prepare('INSERT INTO trash (kind, ref, label, data, deleted_by) VALUES (?, ?, ?, ?, ?)')
    .run('lead', String(id), [row.name, row.email || row.phone].filter(Boolean).join(' · ') || String(id), JSON.stringify(row), user || null);
  d.prepare('DELETE FROM leads WHERE id = ?').run(String(id));
  d.exec('COMMIT');
  logActivity(user, 'moved lead to trash', String(id));
  purgeOld();
}

export function trashMedia(name, user) {
  const files = EXTS.map((e) => `${name}.${e}`).filter((f) => fs.existsSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, f)));
  if (!files.length) return;
  fs.mkdirSync(/*turbopackIgnore: true*/ TRASH_DIR, { recursive: true });
  const stamp = Date.now();
  const moved = files.map((f) => {
    const to = `${stamp}-${f}`;
    fs.renameSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, f), path.join(/*turbopackIgnore: true*/ TRASH_DIR, to));
    return [f, to];
  });
  db().prepare('INSERT INTO trash (kind, ref, label, data, deleted_by) VALUES (?, ?, ?, ?, ?)')
    .run('media', name, name, JSON.stringify(moved), user || null);
  logActivity(user, 'moved picture to trash', name);
  purgeOld();
}

// ---------- list / restore / delete for good ----------
export function listTrash() {
  purgeOld();
  return db().prepare('SELECT id, kind, collection, ref, label, deleted_at, deleted_by FROM trash ORDER BY deleted_at DESC, id DESC').all();
}

export const trashKind = (id) => db().prepare('SELECT kind FROM trash WHERE id = ?').get(Number(id))?.kind;

export const trashCount = () => db().prepare('SELECT COUNT(*) n FROM trash').get().n;

// Puts the thing back where it was. Returns a short message for the page.
export function restore(id, user) {
  const d = db();
  const t = d.prepare('SELECT * FROM trash WHERE id = ?').get(Number(id));
  if (!t) return 'That item is no longer in the trash.';
  const data = JSON.parse(t.data || 'null');
  if (t.kind === 'item') {
    const taken = d.prepare('SELECT 1 FROM items WHERE collection = ? AND id = ?').get(data.collection, data.id);
    const newId = taken ? `${data.id}-restored` : data.id;
    d.prepare('INSERT INTO items (collection, id, sort, data, updated_at, updated_by) VALUES (?, ?, ?, ?, datetime(\'now\'), ?)')
      .run(data.collection, newId, data.sort, data.data, user || null);
  } else if (t.kind === 'lead') {
    if (d.prepare('SELECT 1 FROM leads WHERE id = ?').get(data.id)) return 'A lead with the same ID already exists.';
    const cols = Object.keys(data);
    d.prepare(`INSERT INTO leads (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`).run(...cols.map((c) => data[c]));
  } else if (t.kind === 'media') {
    for (const [orig, to] of data) {
      const from = path.join(/*turbopackIgnore: true*/ TRASH_DIR, to);
      const back = path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, orig);
      if (fs.existsSync(/*turbopackIgnore: true*/ back)) return `A picture called "${t.ref}" was uploaded since. Delete or rename it first.`;
      if (fs.existsSync(/*turbopackIgnore: true*/ from)) fs.renameSync(/*turbopackIgnore: true*/ from, back);
    }
  }
  d.prepare('DELETE FROM trash WHERE id = ?').run(t.id);
  logActivity(user, 'restored from trash', t.kind === 'item' ? `${t.collection}/${t.ref}` : t.ref);
  return null;
}

// Removes it for good, including any files that belonged to it.
export function destroy(id, user) {
  const d = db();
  const t = d.prepare('SELECT * FROM trash WHERE id = ?').get(Number(id));
  if (!t) return;
  const data = JSON.parse(t.data || 'null');
  if (t.kind === 'media') {
    for (const [, to] of data || []) {
      const f = path.join(/*turbopackIgnore: true*/ TRASH_DIR, to);
      if (fs.existsSync(/*turbopackIgnore: true*/ f)) fs.unlinkSync(/*turbopackIgnore: true*/ f);
    }
  } else if (t.kind === 'item') {
    // Uploaded review videos belong to the item: remove the file with it.
    for (const src of looseFiles(JSON.parse(data?.data || '{}'))) {
      const f = path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, src.replace('/uploads/', ''));
      if (fs.existsSync(/*turbopackIgnore: true*/ f)) fs.unlinkSync(/*turbopackIgnore: true*/ f);
    }
  }
  d.prepare('DELETE FROM trash WHERE id = ?').run(t.id);
  if (user) logActivity(user, 'deleted for good', t.kind === 'item' ? `${t.collection}/${t.ref}` : t.ref);
}

export function emptyTrash(user) {
  for (const { id } of db().prepare('SELECT id FROM trash').all()) destroy(id, null);
  logActivity(user, 'emptied the trash', '');
}

function purgeOld() {
  const old = db().prepare(`SELECT id FROM trash WHERE deleted_at < datetime('now', '-${KEEP_DAYS} days')`).all();
  for (const { id } of old) destroy(id, null);
}
