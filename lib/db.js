// The site's database: one SQLite file (Node's built-in node:sqlite, no server to run).
// It holds everything the admin (/admin) edits: content, settings, form leads and admin users.
// Location: $GHR_DATA_DIR/site.db, default ./.data/site.db. Uploaded photos sit next to it in
// ./uploads. Back up that whole folder; it is not part of the code and not in git.
// Server-only: never import this from a 'use client' file.
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { slugify } from './format';
import { siteDefaults, fullAddressOf } from './site';
import {
  preconDefaults, teamDefaults, testimonialDefaults, postDefaults,
  videoDefaults, neighbourhoodDefaults, numberDefaults, pageDefaults,
  reviewVideoDefaults, seoDefaults,
} from './defaults';

export const DATA_DIR = process.env.GHR_DATA_DIR || path.join(process.cwd(), '.data');
export const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');

const SCHEMA = `
CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT);
CREATE TABLE IF NOT EXISTS items (
  collection TEXT NOT NULL,
  id TEXT NOT NULL,
  sort REAL NOT NULL DEFAULT 0,
  data TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_by TEXT,
  PRIMARY KEY (collection, id)
);
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name TEXT,
  role TEXT NOT NULL DEFAULT 'editor',
  pass TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  last_login TEXT
);
CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  form TEXT, name TEXT, email TEXT, phone TEXT, message TEXT, page TEXT,
  data TEXT,
  crm TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  notes TEXT
);
CREATE INDEX IF NOT EXISTS leads_created ON leads (created_at);
CREATE TABLE IF NOT EXISTS activity (
  id INTEGER PRIMARY KEY,
  at TEXT NOT NULL DEFAULT (datetime('now')),
  user TEXT, action TEXT, target TEXT
);
`;

// Seed rows: [collection, id, data]. Runs once, the first time the database is opened.
function seedRows() {
  const rows = [];
  const add = (collection, list, idOf) => list.forEach((d, i) => rows.push([collection, idOf(d, i), i, d]));
  add('team', teamDefaults, (d) => d.slug);
  add('testimonials', testimonialDefaults, (d, i) => `r${i + 1}`);
  add('precon', preconDefaults, (d) => d.code);
  add('posts', postDefaults, (d) => d.slug);
  add('videos', videoDefaults, (d) => d.id);
  reviewVideoDefaults.forEach(({ id, ...d }, i) => rows.push(['reviewVideos', id, i, d]));
  add('neighbourhoods', neighbourhoodDefaults.map((name) => ({ name })), (d) => slugify(d.name));
  add('numbers', numberDefaults.map(([value, label, icon]) => ({ value, label, icon })), (d) => slugify(d.label));
  // Legal pages always name the real address, even when first set up on a test address.
  add('pages', pageDefaults({ ...siteDefaults, url: 'https://gethomerealty.ca' }, fullAddressOf(siteDefaults)), (d) => d.slug);
  rows.push(['settings', 'site', 0, siteDefaults]);
  rows.push(['settings', 'seo', 0, seoDefaults]);
  return rows;
}

function seed(db) {
  if (db.prepare("SELECT 1 FROM meta WHERE key = 'seeded'").get()) return;
  // BEGIN IMMEDIATE takes the write lock, so parallel build workers seed only once.
  db.exec('BEGIN IMMEDIATE');
  try {
    if (!db.prepare("SELECT 1 FROM meta WHERE key = 'seeded'").get()) {
      const ins = db.prepare('INSERT OR IGNORE INTO items (collection, id, sort, data, updated_by) VALUES (?, ?, ?, ?, ?)');
      for (const [c, id, sort, data] of seedRows()) ins.run(c, String(id), sort, JSON.stringify(data), 'seed');
      db.prepare("INSERT INTO meta (key, value) VALUES ('seeded', datetime('now'))").run();
      db.prepare("INSERT OR IGNORE INTO meta (key, value) VALUES ('secret', ?)").run(crypto.randomBytes(32).toString('hex'));
    }
    db.exec('COMMIT');
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
}

let db;
export function getDb() {
  if (db) return db;
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  const d = new DatabaseSync(path.join(DATA_DIR, 'site.db'));
  d.exec('PRAGMA busy_timeout = 8000');
  d.exec('PRAGMA journal_mode = WAL');
  d.exec(SCHEMA);
  seed(d);
  db = d;
  return db;
}

export function logActivity(user, action, target) {
  getDb().prepare('INSERT INTO activity (user, action, target) VALUES (?, ?, ?)').run(user || null, action, target || null);
}
