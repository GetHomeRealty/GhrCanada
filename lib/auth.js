// Admin sign-in. Passwords are stored as scrypt hashes; the session is a signed cookie
// (HMAC-SHA256) that expires after 7 days and stops working when the password changes.
// Server-only.
import crypto from 'node:crypto';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getDb } from './db';

const COOKIE = 'ghr_admin';
const MAX_AGE = 7 * 24 * 3600; // seconds
export const ROLES = {
  admin: 'Admin (everything, incl. users)',
  editor: 'Editor (content and leads)',
  designer: 'Web designer (content, pictures and settings; no leads)',
};
// Who may see leads (customer names, phones, e-mails).
export const canSeeLeads = (user) => user?.role === 'admin' || user?.role === 'editor';

// ---- passwords ----
export function hashPassword(pw) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(pw, salt, 64, { N: 16384, r: 8, p: 1 });
  return `scrypt$${salt.toString('base64')}$${hash.toString('base64')}`;
}

export function checkPassword(pw, stored) {
  const [kind, salt, hash] = String(stored).split('$');
  if (kind !== 'scrypt' || !salt || !hash) return false;
  const want = Buffer.from(hash, 'base64');
  const got = crypto.scryptSync(pw, Buffer.from(salt, 'base64'), want.length, { N: 16384, r: 8, p: 1 });
  return crypto.timingSafeEqual(want, got);
}

export const passwordProblem = (pw) =>
  !pw || pw.length < 10 ? 'Use at least 10 characters.' : null;

// ---- session cookie ----
const secret = () => process.env.ADMIN_SECRET || getDb().prepare("SELECT value FROM meta WHERE key = 'secret'").get().value;
const sign = (data) => crypto.createHmac('sha256', secret()).update(data).digest('base64url');
// Part of the password hash goes into the cookie, so changing the password signs everyone out.
const passTag = (pass) => crypto.createHash('sha256').update(pass).digest('base64url').slice(0, 12);

export async function startSession(user) {
  const payload = Buffer.from(JSON.stringify({ u: user.id, p: passTag(user.pass), e: Math.floor(Date.now() / 1000) + MAX_AGE })).toString('base64url');
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: MAX_AGE,
  });
  getDb().prepare("UPDATE users SET last_login = datetime('now') WHERE id = ?").run(user.id);
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

// The signed-in admin user, or null.
export async function currentUser() {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return null;
  const [payload, sig] = raw.split('.');
  if (!payload || !sig) return null;
  const want = sign(payload);
  if (want.length !== sig.length || !crypto.timingSafeEqual(Buffer.from(want), Buffer.from(sig))) return null;
  let s;
  try {
    s = JSON.parse(Buffer.from(payload, 'base64url').toString());
  } catch {
    return null;
  }
  if (!s.e || s.e < Date.now() / 1000) return null;
  const user = getDb().prepare('SELECT id, email, name, role, pass, active FROM users WHERE id = ?').get(s.u);
  if (!user || !user.active || passTag(user.pass) !== s.p) return null;
  const { pass, ...safe } = user;
  return safe;
}

// Use at the top of every admin page and server action.
// role 'admin' = admins only; 'leads' = admins and editors (not web designers).
export async function requireUser(role) {
  const user = await currentUser();
  if (!user) redirect('/admin/login');
  if (role === 'admin' && user.role !== 'admin') redirect('/admin?denied=1');
  if (role === 'leads' && !canSeeLeads(user)) redirect('/admin?denied=1');
  return user;
}

// ---- sign-in attempts: 5 wrong tries per address or e-mail, then a 15-minute wait ----
const tries = new Map();
export async function loginBlocked(email) {
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  const now = Date.now();
  const keys = [`ip:${ip}`, `em:${String(email).toLowerCase()}`];
  const recent = (k) => (tries.get(k) || []).filter((t) => now - t < 15 * 60 * 1000);
  return {
    blocked: keys.some((k) => recent(k).length >= 5),
    fail: () => keys.forEach((k) => tries.set(k, [...recent(k), now])),
    clear: () => keys.forEach((k) => tries.delete(k)),
  };
}

export function findUserByEmail(email) {
  return getDb().prepare('SELECT * FROM users WHERE email = ?').get(String(email || '').trim());
}
