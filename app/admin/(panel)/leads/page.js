import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { findLeads, leadForms, LEAD_STATUSES } from '@/lib/leads';
import { card, th, td, input, btnLine, btnRed, PageHead, Pill, Notice, when } from '@/components/admin/ui';

export const metadata = { title: 'Leads' };
const PER = 50;

export default async function Leads({ searchParams }) {
  await requireUser('leads');
  const sp = await searchParams;
  const q = sp.q || '';
  const status = sp.status || '';
  const form = sp.form || '';
  const crm = sp.crm || '';
  const page = Math.max(1, Number(sp.page) || 1);
  const { total, rows } = findLeads({ q, status, form, crm, limit: PER, offset: (page - 1) * PER });
  const pages = Math.max(1, Math.ceil(total / PER));
  const qs = (extra) => new URLSearchParams(Object.entries({ q, status, form, crm, ...extra }).filter(([, v]) => v)).toString();
  return (
    <>
      <PageHead title="Leads" sub="Every form sent from the website. Each one is also delivered to the CRM.">
        <a href={`/admin/leads/export?${qs({})}`} className={btnLine}>Export CSV</a>
      </PageHead>
      {sp.deleted && <Notice>Lead moved to the trash. <a href="/admin/trash" className="font-semibold underline">Undo in Trash</a></Notice>}

      <form className={`${card} mb-4 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_170px_220px_160px_auto]`}>
        <input name="q" defaultValue={q} placeholder="Search name, e-mail, phone, message…" className={input} />
        <select name="status" defaultValue={status} className={input} aria-label="Status">
          <option value="">All statuses</option>
          {LEAD_STATUSES.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
        </select>
        <select name="form" defaultValue={form} className={input} aria-label="Form">
          <option value="">All forms</option>
          {leadForms().map((f) => <option key={f.form || 'none'} value={f.form || ''}>{f.form || '(none)'} ({f.n})</option>)}
        </select>
        <select name="crm" defaultValue={crm} className={input} aria-label="CRM delivery">
          <option value="">Any CRM status</option>
          {['sent', 'failed', 'pending', 'not configured'].map((s) => <option key={s} value={s}>CRM: {s}</option>)}
        </select>
        <div className="flex gap-2">
          <button className={btnRed}>Filter</button>
          {(q || status || form || crm) && <Link href="/admin/leads" className={btnLine}>Clear</Link>}
        </div>
      </form>

      <div className={`${card} overflow-hidden`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px]">
            <thead><tr><th className={th}>Name</th><th className={th}>E-mail</th><th className={th}>Phone</th><th className={th}>Form</th><th className={th}>Received</th><th className={th}>Status</th><th className={th}>CRM</th></tr></thead>
            <tbody>
              {rows.map((l) => (
                <tr key={l.id} className="hover:bg-[#fafafb]">
                  <td className={td}><Link href={`/admin/leads/${l.id}`} className="font-medium hover:text-[#d2161e]">{l.name || '(no name)'}</Link></td>
                  <td className={`${td} text-[13px]`}>{l.email}</td>
                  <td className={`${td} whitespace-nowrap text-[13px]`}>{l.phone}</td>
                  <td className={`${td} text-[13px]`}>{l.form}</td>
                  <td className={`${td} whitespace-nowrap text-[13px] text-[#4a5060]`}>{when(l.created_at)}</td>
                  <td className={td}><Pill>{l.status}</Pill></td>
                  <td className={td}><Pill>{l.crm}</Pill></td>
                </tr>
              ))}
              {!rows.length && <tr><td colSpan={7} className={`${td} py-10 text-center text-[#7a7f8c]`}>No leads match.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 text-[13px] text-[#6b7080]">
          <span>{total} lead{total === 1 ? '' : 's'}</span>
          {pages > 1 && (
            <span className="flex items-center gap-2">
              {page > 1 && <Link className={btnLine} href={`/admin/leads?${qs({ page: page - 1 })}`}>← Newer</Link>}
              Page {page} of {pages}
              {page < pages && <Link className={btnLine} href={`/admin/leads?${qs({ page: page + 1 })}`}>Older →</Link>}
            </span>
          )}
        </div>
      </div>
    </>
  );
}
