import Link from 'next/link';
import { requireUser, canSeeLeads } from '@/lib/auth';
import { leadStats, findLeads } from '@/lib/leads';
import { count, list } from '@/lib/store';
import { getDb } from '@/lib/db';
import { collections } from '@/lib/admin/schema';
import { card, th, td, PageHead, Pill, Notice, when } from '@/components/admin/ui';

export const metadata = { title: 'Dashboard' };

function Stat({ label, value, href, accent }) {
  return (
    <Link href={href} className={`${card} block p-5 transition hover:border-[#d9d9de] hover:shadow-md`}>
      <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#7a7f8c]">{label}</p>
      <p className={`mt-2 text-[32px] font-semibold leading-none ${accent ? 'text-[#d2161e]' : 'text-[#14171f]'}`}>{value}</p>
    </Link>
  );
}

export default async function Dashboard({ searchParams }) {
  const user = await requireUser();
  const { denied } = await searchParams;
  // Web designers don't see leads (customer contact details).
  const leads = canSeeLeads(user);
  const s = leads ? leadStats() : {};
  const recent = leads ? findLeads({ limit: 8 }).rows : [];
  const activity = getDb().prepare(`SELECT * FROM activity ${leads ? '' : "WHERE action NOT LIKE '%lead%' AND IFNULL(user, '') NOT LIKE 'website (%'"} ORDER BY id DESC LIMIT 10`).all();
  const content = ['team', 'precon', 'testimonials', 'reviewVideos', 'posts'].map((k) => [k, collections[k].label, count(k)]);
  return (
    <>
      <PageHead title={`Welcome${user.name ? `, ${user.name.split(' ')[0]}` : ''}`} sub="What is happening on gethomerealty.ca" />
      {denied && <Notice kind="warn">Only admins can open that page.</Notice>}
      {(() => { const n = list('testimonials').filter((t) => t.pending).length; return n > 0 && <Notice kind="warn">{n} new review{n > 1 ? 's' : ''} from the website waiting for approval. <Link className="font-semibold underline" href="/admin/c/testimonials">Review now</Link></Notice>; })()}
      {leads && s.failed > 0 && <Notice kind="error">{s.failed} lead{s.failed > 1 ? 's' : ''} could not be sent to the CRM. <Link className="font-semibold underline" href="/admin/leads?crm=failed">Review and resend</Link></Notice>}

      {leads && <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Leads today" value={s.today} href="/admin/leads" accent />
        <Stat label="Last 7 days" value={s.week} href="/admin/leads" />
        <Stat label="New, not handled" value={s.open} href="/admin/leads?status=new" accent={s.open > 0} />
        <Stat label="All leads" value={s.total} href="/admin/leads" />
      </div>}

      <div className={`grid gap-6 ${leads ? 'xl:grid-cols-[minmax(0,1fr)_340px]' : 'lg:grid-cols-2'}`}>
        {leads && <section className={`${card} overflow-hidden`}>
          <div className="flex items-center justify-between px-5 py-4">
            <h2 className="text-[16px] font-semibold">Recent leads</h2>
            <Link href="/admin/leads" className="text-[13px] font-medium text-[#d2161e] hover:underline">All leads →</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead><tr><th className={th}>Name</th><th className={th}>Contact</th><th className={th}>Form</th><th className={th}>Received</th><th className={th}>Status</th></tr></thead>
              <tbody>
                {recent.map((l) => (
                  <tr key={l.id} className="hover:bg-[#fafafb]">
                    <td className={td}><Link href={`/admin/leads/${l.id}`} className="font-medium hover:text-[#d2161e]">{l.name || '(no name)'}</Link></td>
                    <td className={`${td} text-[13px] text-[#4a5060]`}>{l.email || l.phone}</td>
                    <td className={`${td} text-[13px]`}>{l.form}</td>
                    <td className={`${td} whitespace-nowrap text-[13px] text-[#4a5060]`}>{when(l.created_at)}</td>
                    <td className={td}><Pill>{l.status}</Pill></td>
                  </tr>
                ))}
                {!recent.length && <tr><td className={`${td} text-center text-[#7a7f8c]`} colSpan={5}>No leads yet. Form submissions from the website will appear here.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>}

        <div className={leads ? 'space-y-6' : 'contents'}>
          <section className={`${card} p-5`}>
            <h2 className="mb-3 text-[16px] font-semibold">Website content</h2>
            <ul className="divide-y divide-[#f0f0f3]">
              {content.map(([k, label, n]) => (
                <li key={k}><Link href={`/admin/c/${k}`} className="flex items-center justify-between py-2.5 text-[14px] hover:text-[#d2161e]"><span>{label}</span><span className="font-semibold">{n}</span></Link></li>
              ))}
            </ul>
          </section>
          <section className={`${card} p-5`}>
            <h2 className="mb-3 text-[16px] font-semibold">Recent changes</h2>
            <ul className="space-y-2.5">
              {activity.map((a) => (
                <li key={a.id} className="text-[13px] leading-snug">
                  <span className="font-medium">{a.user || 'system'}</span> <span className="text-[#4a5060]">{a.action}</span>{a.target && <span className="text-[#4a5060]"> {a.target}</span>}
                  <span className="block text-[12px] text-[#9a9eab]">{when(a.at)}</span>
                </li>
              ))}
              {!activity.length && <li className="text-[13px] text-[#7a7f8c]">Nothing yet.</li>}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
