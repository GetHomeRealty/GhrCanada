// Creates an admin account, or resets its password if the e-mail already exists.
// Run on the server, in the site folder:
//   node scripts/create-admin.mjs you@gethomerealty.ca "Your Name"
// It asks for the password (not shown, not saved in shell history).
// Uses the same database as the site: $GHR_DATA_DIR/site.db (default ./.data/site.db).
import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';

const [email, ...nameParts] = process.argv.slice(2);
if (!email || !email.includes('@')) {
  console.log('Usage: node scripts/create-admin.mjs <email> "<name>" [--editor]');
  process.exit(1);
}
const role = nameParts.includes('--editor') ? 'editor' : 'admin';
const name = nameParts.filter((x) => x !== '--editor').join(' ') || email.split('@')[0];

function ask(q) {
  return new Promise((resolve) => {
    if (process.env.ADMIN_PASSWORD) return resolve(process.env.ADMIN_PASSWORD); // for automated setups
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => rl.output.write(s.includes(q) ? s : '');
    rl.question(q, (a) => { rl.close(); process.stdout.write('\n'); resolve(a); });
  });
}

const pw = await ask('Password (at least 10 characters): ');
if (!pw || pw.length < 10) {
  console.error('Password too short.');
  process.exit(1);
}
const salt = crypto.randomBytes(16);
const hash = `scrypt$${salt.toString('base64')}$${crypto.scryptSync(pw, salt, 64, { N: 16384, r: 8, p: 1 }).toString('base64')}`;

const dir = process.env.GHR_DATA_DIR || path.join(process.cwd(), '.data');
fs.mkdirSync(dir, { recursive: true });
const db = new DatabaseSync(path.join(dir, 'site.db'));
db.exec('PRAGMA busy_timeout = 8000');
db.exec(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE COLLATE NOCASE, name TEXT,
  role TEXT NOT NULL DEFAULT 'editor', pass TEXT NOT NULL, active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')), last_login TEXT)`);
const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
if (existing) {
  db.prepare('UPDATE users SET pass = ?, active = 1 WHERE id = ?').run(hash, existing.id);
  console.log(`Password reset for ${email}.`);
} else {
  db.prepare('INSERT INTO users (email, name, role, pass) VALUES (?, ?, ?, ?)').run(email, name, role, hash);
  console.log(`Created ${role} account ${email}. Sign in at /admin/login.`);
}
