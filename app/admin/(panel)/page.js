import Link from 'next/link';
import { requireUser, canSeeLeads } from '@/lib/auth';
import { leadStats, findLeads } from '@/lib/leads';
import { count, list } from '@/lib/store';
import { getDb } from '@/lib/db';
import { collections } from '@/lib/admin/schema';
import { card, th, td, Pill, Notice, when } from '@/components/admin/ui';

export const metadata = { title: 'Dashboard' };

const ic = {
  today: 'M12 8v4l3 2M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z',
  week: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  open: 'M22 12h-6l-2 3h-4l-2-3H2M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.7 4H7.3a2 2 0 0 0-1.8 1.1z',
  total: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  team: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  precon: 'M3 21h18M5 21V7l7-4 7 4v14M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4',
  testimonials: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  reviewVideos: 'M23 7l-7 5 7 5zM14 5H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z',
  posts: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
};
const Icon = ({ d, className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
);
// Colour per card: [icon tile, glow]
const tones = {
  red: ['bg-[#fdecec] text-[#d2161e]', 'from-[#d2161e]/10'],
  blue: ['bg-[#eef3ff] text-[#2c56c8]', 'from-[#2c56c8]/10'],
  amber: ['bg-[#fff4dc] text-[#b57a00]', 'from-[#f5b301]/12'],
  green: ['bg-[#e8f7ee] text-[#1e7a43]', 'from-[#1e7a43]/10'],
  violet: ['bg-[#f1ecff] text-[#6a3fc7]', 'from-[#6a3fc7]/10'],
};

// Soft pastel fill per stat card: [card, icon tile, accent text, pill]
const statBg = {
  red: ['bg-[linear-gradient(135deg,#fff5f5_0%,#ffe4e4_100%)] border-[#f9caca]', 'bg-[linear-gradient(135deg,#f0434b,#c0161d)]', 'text-[#c0161d]', 'bg-[#c0161d]/10 text-[#a3121a]'],
  blue: ['bg-[linear-gradient(135deg,#f5f8ff_0%,#e3ebff_100%)] border-[#cddbfb]', 'bg-[linear-gradient(135deg,#4f7cf0,#2340a8)]', 'text-[#2340a8]', 'bg-[#2c56c8]/10 text-[#2340a8]'],
  amber: ['bg-[linear-gradient(135deg,#fffaf0_0%,#ffefcc_100%)] border-[#f8dfa3]', 'bg-[linear-gradient(135deg,#fbbf24,#e07a00)]', 'text-[#b25f00]', 'bg-[#e07a00]/10 text-[#9a5200]'],
  green: ['bg-[linear-gradient(135deg,#f3fcf6_0%,#daf5e4_100%)] border-[#bfe8cf]', 'bg-[linear-gradient(135deg,#34c77b,#157a45)]', 'text-[#157a45]', 'bg-[#157a45]/10 text-[#126a3c]'],
  violet: ['bg-[linear-gradient(135deg,#f8f5ff_0%,#ebe2ff_100%)] border-[#d9cbfb]', 'bg-[linear-gradient(135deg,#9b6dff,#5a2fc0)]', 'text-[#5a2fc0]', 'bg-[#5a2fc0]/10 text-[#4b25a6]'],
};

function Stat({ label, value, href, icon, tone = 'blue', hint }) {
  const [bg, tile, accent, pill] = statBg[tone];
  return (
    <Link href={href} className={`group relative block overflow-hidden rounded-2xl border p-4 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,.05)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_-18px_rgba(16,24,40,.35)] ${bg}`}>
      <span aria-hidden className={`pointer-events-none absolute -bottom-6 -right-4 opacity-[0.08] transition duration-300 group-hover:scale-110 ${accent}`}><Icon d={icon} className="h-24 w-24" /></span>
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase leading-tight tracking-[0.06em] text-[#5b6070] sm:text-[12px] sm:tracking-[0.08em]">{label}</p>
          <p className={`mt-2.5 text-[30px] font-bold sm:mt-3 sm:text-[36px] leading-none tracking-tight ${accent}`}>{value}</p>
          {hint && <p className={`mt-2 inline-flex whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] sm:px-2.5 sm:text-[11.5px] font-medium ${pill}`}>{hint}</p>}
        </div>
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white shadow-md sm:h-11 sm:w-11 sm:rounded-xl ${tile}`}><Icon d={icon} /></span>
      </div>
    </Link>
  );
}

const initials = (t) => String(t || '?').replace(/@.*/, '').split(/[\s._-]+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || '?';
const avatarTone = (t) => ['bg-[#fdecec] text-[#c0161d]', 'bg-[#eef3ff] text-[#2c56c8]', 'bg-[#e8f7ee] text-[#1e7a43]', 'bg-[#f1ecff] text-[#6a3fc7]', 'bg-[#fff4dc] text-[#946200]'][[...String(t || '')].reduce((n, c) => n + c.charCodeAt(0), 0) % 5];

export default async function Dashboard({ searchParams }) {
  const user = await requireUser();
  const { denied, more } = await searchParams;
  const showAll = more === 'changes';
  // Web designers don't see leads (customer contact details).
  const leads = canSeeLeads(user);
  const s = leads ? leadStats() : {};
  const recent = leads ? findLeads({ limit: 8 }).rows : [];
  const activity = getDb().prepare(`SELECT * FROM activity ${leads ? '' : "WHERE action NOT LIKE '%lead%' AND IFNULL(user, '') NOT LIKE 'website (%'"} ORDER BY id DESC LIMIT ?`).all(showAll ? 50 : 7);
  const hasMore = showAll || activity.length > 6;
  const shown = showAll ? activity : activity.slice(0, 6);
  const content = ['team', 'precon', 'testimonials', 'reviewVideos', 'posts'].map((k) => [k, collections[k].label, count(k)]);
  const hour = Number(new Intl.DateTimeFormat('en-CA', { hour: 'numeric', hour12: false, timeZone: 'America/Toronto' }).format(new Date()));
  const greet = hour < 5 ? 'Good evening' : hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const today = new Intl.DateTimeFormat('en-CA', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'America/Toronto' }).format(new Date());
  const contentTone = { team: 'blue', precon: 'amber', testimonials: 'green', reviewVideos: 'violet', posts: 'red' };
  return (
    <>
      {/* Welcome banner: stays pinned under the top bar while the dashboard scrolls (desktop). */}
      <div className="mb-6 lg:sticky lg:top-14 lg:z-10 lg:-mx-8 lg:-mt-8 lg:bg-[#f6f6f8] lg:px-8 lg:pb-4 lg:pt-8 lg:mb-2">
      <section className="relative overflow-hidden rounded-2xl bg-[linear-gradient(120deg,#0f1d33_0%,#1b2f52_55%,#7a1220_100%)] px-6 py-7 text-white shadow-[0_20px_50px_-28px_rgba(15,29,51,.8)] sm:px-8">
        <span aria-hidden className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full bg-[#d2161e]/40 blur-[70px]" />
        <span aria-hidden className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-[#2c56c8]/30 blur-[70px]" />
        <div className="relative flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/60">{today}</p>
            <h1 className="mt-2 text-[26px] font-semibold tracking-tight sm:text-[30px]">{greet}{user.name ? `, ${user.name.split(' ')[0]}` : ''} 👋</h1>
            <p className="mt-1 text-[14px] text-white/75">What is happening on gethomerealty.ca</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {leads && <Link href="/admin/leads" className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-[14px] font-semibold text-[#0f1d33] shadow-sm transition hover:bg-white/90"><Icon d={ic.total} className="h-4 w-4" />Leads</Link>}
            <a href="/" target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 text-[14px] font-medium text-white backdrop-blur transition hover:bg-white/20">View website ↗</a>
          </div>
        </div>
      </section>
      </div>

      {denied && <Notice kind="warn">Only admins can open that page.</Notice>}
      {(() => { const n = list('testimonials').filter((t) => t.pending).length; return n > 0 && <Notice kind="warn">{n} new review{n > 1 ? 's' : ''} from the website waiting for approval. <Link className="font-semibold underline" href="/admin/c/testimonials">Review now</Link></Notice>; })()}
      {leads && s.failed > 0 && <Notice kind="error">{s.failed} lead{s.failed > 1 ? 's' : ''} could not be sent to the CRM. <Link className="font-semibold underline" href="/admin/leads?crm=failed">Review and resend</Link></Notice>}

      {leads && <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Leads today" value={s.today} href="/admin/leads" icon={ic.today} tone="red" hint="Since midnight" />
        <Stat label="Last 7 days" value={s.week} href="/admin/leads" icon={ic.week} tone="blue" hint="This week" />
        <Stat label="New, not handled" value={s.open} href="/admin/leads?status=new" icon={ic.open} tone="amber" hint={s.open > 0 ? 'Needs a reply' : 'All caught up'} />
        <Stat label="All leads" value={s.total} href="/admin/leads" icon={ic.total} tone="green" hint="Since launch" />
      </div>}

      <div className={`grid items-start gap-6 ${leads ? 'xl:grid-cols-[minmax(0,1fr)_360px]' : 'lg:grid-cols-2'}`}>
        {leads && <section className={`${card} overflow-hidden`}>
          <div className="flex items-center justify-between border-b border-[#f0f0f3] px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#fdecec] text-[#d2161e]"><Icon d={ic.total} className="h-[18px] w-[18px]" /></span>
              <div>
                <h2 className="text-[16px] font-semibold leading-tight">Recent leads</h2>
                <p className="text-[12px] text-[#9a9eab]">Latest form submissions from the website</p>
              </div>
            </div>
            <Link href="/admin/leads" className="shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] font-medium text-[#d2161e] transition hover:bg-[#fdecec]">All leads →</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead><tr><th className={th}>Name</th><th className={th}>Form</th><th className={th}>Received</th><th className={th}>Status</th></tr></thead>
              <tbody>
                {recent.map((l) => (
                  <tr key={l.id} className="transition hover:bg-[#fafafb]">
                    <td className={td}>
                      <Link href={`/admin/leads/${l.id}`} className="flex items-center gap-3">
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold ${avatarTone(l.name || l.email)}`}>{initials(l.name || l.email)}</span>
                        <span className="min-w-0 leading-tight">
                          <span className="block font-medium hover:text-[#d2161e]">{l.name || '(no name)'}</span>
                          <span className="block truncate text-[12.5px] text-[#7a7f8c]">{l.email || l.phone}</span>
                        </span>
                      </Link>
                    </td>
                    <td className={`${td} text-[13px]`}>{l.form}</td>
                    <td className={`${td} whitespace-nowrap text-[13px] text-[#4a5060]`}>{when(l.created_at)}</td>
                    <td className={td}><Pill>{l.status}</Pill></td>
                  </tr>
                ))}
                {!recent.length && (
                  <tr><td className={`${td} py-12 text-center text-[#7a7f8c]`} colSpan={4}>
                    <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#f4f4f6] text-[#9a9eab]"><Icon d={ic.open} /></span>
                    No leads yet. Form submissions from the website will appear here.
                  </td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>}

        <div className={leads ? 'space-y-6' : 'contents'}>
          <section className={`${card} p-5`}>
            <h2 className="mb-3 text-[16px] font-semibold">Website content</h2>
            <ul className="space-y-1.5">
              {content.map(([k, label, n]) => {
                const [tile] = tones[contentTone[k]];
                return (
                  <li key={k}>
                    <Link href={`/admin/c/${k}`} className="group flex items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-[#f7f7f9]">
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${tile}`}><Icon d={ic[k]} className="h-[18px] w-[18px]" /></span>
                      <span className="flex-1 text-[14px] text-[#1f2430] group-hover:text-[#d2161e]">{label}</span>
                      <span className="rounded-full bg-[#f1f1f4] px-2.5 py-0.5 text-[13px] font-semibold text-[#14171f]">{n}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
          <section className={`${card} p-5`}>
            <h2 className="mb-4 text-[16px] font-semibold">Recent changes</h2>
            <ol className="relative space-y-4 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-px before:bg-[#ececf0]">
              {shown.map((a) => (
                <li key={a.id} className="relative flex gap-3 text-[13px] leading-snug">
                  <span className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ring-4 ring-white ${avatarTone(a.user)}`}>{initials(a.user || 'system')}</span>
                  <span className="min-w-0 pt-0.5">
                    <span className="break-words"><span className="font-medium">{a.user || 'system'}</span> <span className="text-[#4a5060]">{a.action}</span>{a.target && <span className="text-[#4a5060]"> {a.target}</span>}</span>
                    <span className="mt-0.5 block text-[12px] text-[#9a9eab]">{when(a.at)}</span>
                  </span>
                </li>
              ))}
              {!activity.length && <li className="text-[13px] text-[#7a7f8c]">Nothing yet.</li>}
            </ol>
            {hasMore && (
              <Link href={showAll ? '/admin' : '/admin?more=changes'} scroll={false} className="mt-4 flex items-center justify-center gap-1.5 rounded-lg border border-[#ececf0] py-2 text-[13px] font-semibold text-[#2c56c8] transition hover:bg-[#f5f7fc]">
                {showAll ? 'Show less' : 'Show more'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`h-4 w-4 ${showAll ? 'rotate-180' : ''}`} aria-hidden><path d="m6 9 6 6 6-6" /></svg>
              </Link>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
