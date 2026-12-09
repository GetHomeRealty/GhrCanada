// Read and write admin-managed content. Each collection (team, testimonials, precon, ...)
// is a list of JSON items with an id and a sort order. Server-only.
import crypto from 'node:crypto';
import { getDb, logActivity } from './db';

const parse = (r) => ({ ...JSON.parse(r.data), _id: r.id, _updated: r.updated_at });

export function list(collection) {
  return getDb()
    .prepare('SELECT id, data, updated_at FROM items WHERE collection = ? ORDER BY sort, rowid')
    .all(collection)
    .map(parse);
}

export function get(collection, id) {
  const r = getDb().prepare('SELECT id, data, updated_at FROM items WHERE collection = ? AND id = ?').get(collection, String(id));
  return r ? parse(r) : null;
}

export function count(collection) {
  return getDb().prepare('SELECT COUNT(*) n FROM items WHERE collection = ?').get(collection).n;
}

// Create (id null) or update an item. New items go to the top or bottom of the list.
export function save(collection, id, data, user, { position = 'bottom' } = {}) {
  const db = getDb();
  const clean = { ...data };
  delete clean._id;
  delete clean._updated;
  const json = JSON.stringify(clean);
  if (id && db.prepare('SELECT 1 FROM items WHERE collection = ? AND id = ?').get(collection, String(id))) {
    db.prepare("UPDATE items SET data = ?, updated_at = datetime('now'), updated_by = ? WHERE collection = ? AND id = ?")
      .run(json, user || null, collection, String(id));
    logActivity(user, 'updated', `${collection}/${id}`);
    return String(id);
  }
  const newId = id ? String(id) : crypto.randomUUID().slice(0, 8);
  const edge = db.prepare(`SELECT ${position === 'top' ? 'MIN' : 'MAX'}(sort) s FROM items WHERE collection = ?`).get(collection).s ?? 0;
  db.prepare('INSERT INTO items (collection, id, sort, data, updated_by) VALUES (?, ?, ?, ?, ?)')
    .run(collection, newId, position === 'top' ? edge - 1 : edge + 1, json, user || null);
  logActivity(user, 'created', `${collection}/${newId}`);
  return newId;
}

export function remove(collection, id, user) {
  getDb().prepare('DELETE FROM items WHERE collection = ? AND id = ?').run(collection, String(id));
  logActivity(user, 'deleted', `${collection}/${id}`);
}

// Move an item one place up (-1) or down (+1).
export function move(collection, id, dir, user) {
  const db = getDb();
  const rows = db.prepare('SELECT id FROM items WHERE collection = ? ORDER BY sort, rowid').all(collection).map((r) => r.id);
  const i = rows.indexOf(String(id));
  const j = i + dir;
  if (i < 0 || j < 0 || j >= rows.length) return;
  [rows[i], rows[j]] = [rows[j], rows[i]];
  const upd = db.prepare('UPDATE items SET sort = ? WHERE collection = ? AND id = ?');
  db.exec('BEGIN');
  rows.forEach((rid, k) => upd.run(k, collection, rid));
  db.exec('COMMIT');
  logActivity(user, 'reordered', `${collection}/${id}`);
}

export function getSettings(key) {
  return get('settings', key) || {};
}
