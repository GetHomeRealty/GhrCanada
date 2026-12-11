'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const I = {
  dash: 'M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z',
  leads: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  team: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  testimonials: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  precon: 'M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 10h.01M15 10h.01',
  posts: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM8 7h8M8 11h6',
  videos: 'M23 7l-7 5 7 5zM1 5h15v14H1z',
  reviewVideos: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM10 8l5 3-5 3z',
  pages: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5',
  numbers: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  media: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM20 8v6M23 11h-6',
  trash: 'M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6',
  seo: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35M8 11l2 2 4-4',
  site: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3',
};
const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
);

export default function Sidebar({ logo, logoLight, groups, isAdmin, showLeads = true, newLeads, pendingReviews, trashCount }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href) => (href === '/admin' ? path === '/admin' : path === href || path.startsWith(`${href}/`));
  const link = (href, label, icon, badge, count) => (
    <Link
      key={href}
      href={href}
      onClick={() => setOpen(false)}
      className={`group relative flex items-center gap-2.5 rounded-lg px-2 py-[2px] text-[13.5px] transition ${active(href) ? 'bg-[linear-gradient(135deg,#e01b24,#a3121a)] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(210,22,30,.8)]' : 'text-white/70 hover:bg-white/[0.06] hover:text-white'}`}
    >
      <span className={`flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-md transition ${active(href) ? 'bg-white/20' : 'bg-white/[0.06] group-hover:bg-white/10'}`}>
        <Icon d={I[icon] || I.pages} />
      </span>
      <span className="flex-1">{label}</span>
      {badge ? <span className={`rounded-full px-1.5 text-[11px] font-semibold leading-5 ${active(href) ? 'bg-white text-[#c0161d]' : 'bg-[#e01b24] text-white'}`}>{badge}</span> : null}
      {count ? <span className="rounded-full bg-white/10 px-1.5 text-[11px] font-semibold leading-5 text-white/80">{count}</span> : null}
    </Link>
  );
  return (
    <>
      <button type="button" onClick={() => setOpen(!open)} className={`fixed top-3 z-50 rounded-lg border border-[#e2e2e6] bg-white p-2 shadow-sm transition-[left] lg:hidden ${open ? 'left-[260px]' : 'left-3'}`} aria-label={open ? 'Close menu' : 'Menu'} aria-expanded={open}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={open ? 'M6 6l12 12M18 6 6 18' : 'M3 6h18M3 12h18M3 18h18'} /></svg>
      </button>
      <aside className={`fixed inset-y-0 left-0 z-40 w-[248px] flex flex-col overflow-hidden bg-[linear-gradient(180deg,#0f1d33_0%,#14243f_55%,#1c1630_100%)] px-3 pb-2.5 pt-2.5 transition-transform lg:translate-x-0 ${open ? 'translate-x-0 shadow-xl' : '-translate-x-full'}`}>
        <span aria-hidden className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#d2161e]/25 blur-[60px]" />
        <Link href="/admin" className="relative mb-2 block shrink-0 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 [@media(max-height:720px)]:py-1.5">
          <img src={logoLight || logo} alt="Get Home Realty" className="h-auto w-full max-w-[150px]" />
          <span className="mt-1 flex items-center gap-1.5 text-[10px] [@media(max-height:720px)]:hidden font-semibold uppercase tracking-[0.16em] text-white/55">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e] shadow-[0_0_8px_#22c55e]" aria-hidden />Website admin
          </span>
        </Link>
        {/* Logo stays put; only the menu scrolls */}
        <nav className="no-scrollbar relative -mx-3 min-h-0 flex-1 space-y-px overflow-y-auto px-3 pb-1" aria-label="Admin">
          {link('/admin', 'Dashboard', 'dash')}
          {showLeads && link('/admin/leads', 'Leads', 'leads', newLeads)}
          {groups.map(([group, items]) => (
            <div key={group} className="pt-1">
              <p className="flex items-center gap-2 px-2 pb-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/35 after:h-px after:flex-1 after:bg-white/10">{group}</p>
              {items.map(([key, label]) => link(`/admin/c/${key}`, label, key, key === 'testimonials' ? pendingReviews : 0))}
            </div>
          ))}
          <div className="pt-1">
            <p className="flex items-center gap-2 px-2 pb-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/35 after:h-px after:flex-1 after:bg-white/10">Site</p>
            {link('/admin/media', 'Media', 'media')}
            {link('/admin/seo', 'SEO', 'seo')}
            {link('/admin/settings', 'Settings', 'settings')}
            {isAdmin && link('/admin/users', 'Users', 'users')}
            {link('/admin/trash', 'Trash', 'trash', 0, trashCount)}
            <a href="/" target="_blank" rel="noopener" className="mt-1.5 flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1 text-[13.5px] font-medium text-white transition hover:border-white/20 hover:bg-white/10">
              <span className="flex h-[26px] w-[26px] items-center justify-center rounded-md bg-white text-[#0f1d33]"><Icon d={I.site} /></span>
              <span className="flex-1">View website</span>
              <span aria-hidden className="text-white/50">↗</span>
            </a>
          </div>
        </nav>
      </aside>
      {open && <div className="fixed inset-0 z-30 bg-black/20 lg:hidden" onClick={() => setOpen(false)} aria-hidden />}
    </>
  );
}
