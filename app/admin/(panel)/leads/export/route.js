// CSV download of the leads list (same filters as the Leads page). Signed-in staff only.
import { currentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';

const cell = (v) => {
  const s = String(v ?? '');
  // Quote everything; neutralise spreadsheet formulas (=, +, -, @ at the start).
  return `"${(/^[=+\-@]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
};

export async function GET(req) {
  if (!(await currentUser())) return new Response('Sign in first.', { status: 401 });
  const p = new URL(req.url).searchParams;
  const where = [];
  const args = [];
  if (p.get('q')) { where.push('(name LIKE ? OR email LIKE ? OR phone LIKE ? OR message LIKE ?)'); const l = `%${p.get('q')}%`; args.push(l, l, l, l); }
  for (const k of ['status', 'form', 'crm']) if (p.get(k)) { where.push(`${k} = ?`); args.push(p.get(k)); }
  const rows = getDb().prepare(`SELECT * FROM leads ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY created_at DESC`).all(...args);
  const head = ['Received (UTC)', 'Name', 'E-mail', 'Phone', 'Form', 'Message', 'Page', 'Status', 'CRM', 'Notes', 'Reference'];
  const lines = [head.map(cell).join(',')].concat(rows.map((r) => [r.created_at, r.name, r.email, r.phone, r.form, r.message, r.page, r.status, r.crm, r.notes, r.id].map(cell).join(',')));
  return new Response(`﻿${lines.join('\r\n')}`, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="gethomerealty-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
}
