// Form submissions kept in the site's database (admin > Leads). Every lead is also sent
// to the CRM (lib/crm.js); `crm` records whether that worked. Server-only.
import { getDb } from './db';

export const LEAD_STATUSES = ['new', 'contacted', 'qualified', 'closed', 'spam'];

export function saveLead(lead) {
  getDb()
    .prepare('INSERT OR IGNORE INTO leads (id, form, name, email, phone, message, page, data, crm) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .run(lead.submission_id, lead.form || null, lead.name || null, lead.email || null, lead.phone || null,
      lead.message || null, lead.page || null, JSON.stringify(lead), 'pending');
}

export function markLeadCrm(id, crm) {
  getDb().prepare('UPDATE leads SET crm = ? WHERE id = ?').run(crm, id);
}

export function getLead(id) {
  const r = getDb().prepare('SELECT * FROM leads WHERE id = ?').get(id);
  return r ? { ...r, data: JSON.parse(r.data || '{}') } : null;
}

// Search and filter. q matches name, email, phone and message.
export function findLeads({ q = '', status = '', form = '', crm = '', limit = 50, offset = 0 } = {}) {
  const where = [];
  const args = [];
  if (q) {
    where.push('(name LIKE ? OR email LIKE ? OR phone LIKE ? OR message LIKE ?)');
    const like = `%${q}%`;
    args.push(like, like, like, like);
  }
  if (status) { where.push('status = ?'); args.push(status); }
  if (form) { where.push('form = ?'); args.push(form); }
  if (crm) { where.push('crm = ?'); args.push(crm); }
  const w = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const db = getDb();
  const total = db.prepare(`SELECT COUNT(*) n FROM leads ${w}`).get(...args).n;
  const rows = db.prepare(`SELECT id, created_at, form, name, email, phone, status, crm FROM leads ${w} ORDER BY created_at DESC, rowid DESC LIMIT ? OFFSET ?`).all(...args, limit, offset);
  return { total, rows };
}

export const leadForms = () => getDb().prepare('SELECT form, COUNT(*) n FROM leads GROUP BY form ORDER BY n DESC').all();

export function updateLead(id, { status, notes }) {
  getDb().prepare('UPDATE leads SET status = COALESCE(?, status), notes = COALESCE(?, notes) WHERE id = ?').run(status ?? null, notes ?? null, id);
}

export function deleteLead(id) {
  getDb().prepare('DELETE FROM leads WHERE id = ?').run(id);
}

export function leadStats() {
  const db = getDb();
  const one = (sql) => db.prepare(sql).get().n;
  return {
    today: one("SELECT COUNT(*) n FROM leads WHERE date(created_at, 'localtime') = date('now', 'localtime')"),
    week: one("SELECT COUNT(*) n FROM leads WHERE created_at >= datetime('now', '-7 days')"),
    open: one("SELECT COUNT(*) n FROM leads WHERE status = 'new'"),
    failed: one("SELECT COUNT(*) n FROM leads WHERE crm = 'failed'"),
    total: one('SELECT COUNT(*) n FROM leads'),
  };
}
