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
  site: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3',
};
const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
);

export default function Sidebar({ logo, groups, isAdmin, showLeads = true, newLeads, pendingReviews, trashCount }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href) => (href === '/admin' ? path === '/admin' : path === href || path.startsWith(`${href}/`));
  const link = (href, label, icon, badge, count) => (
    <Link
      key={href}
      href={href}
      onClick={() => setOpen(false)}
      className={`relative flex items-center gap-3 rounded-lg px-3 py-2 text-[14px] transition ${active(href) ? 'bg-[#fdecec] font-semibold text-[#c0161d]' : 'text-[#3a3f4c] hover:bg-[#f4f4f6]'}`}
    >
      {active(href) && <span className="absolute -left-3 top-1.5 bottom-1.5 w-[3px] rounded-r bg-[#d2161e]" aria-hidden />}
      <Icon d={I[icon] || I.pages} />
      <span className="flex-1">{label}</span>
      {badge ? <span className="rounded-full bg-[#d2161e] px-1.5 text-[11px] font-semibold leading-5 text-white">{badge}</span> : null}
      {count ? <span className="rounded-full bg-[#ececf0] px-1.5 text-[11px] font-semibold leading-5 text-[#5b6070]">{count}</span> : null}
    </Link>
  );
  return (
    <>
      <button type="button" onClick={() => setOpen(!open)} className="fixed left-3 top-3 z-50 rounded-lg border border-[#e2e2e6] bg-white p-2 lg:hidden" aria-label="Menu" aria-expanded={open}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
      </button>
      <aside className={`fixed inset-y-0 left-0 z-40 w-[248px] overflow-y-auto border-r border-[#ececf0] bg-white px-3 pb-6 pt-5 transition-transform lg:translate-x-0 ${open ? 'translate-x-0 shadow-xl' : '-translate-x-full'}`}>
        <Link href="/admin" className="mb-6 block px-3">
          <img src={logo} alt="Get Home Realty" className="h-auto w-full max-w-[190px]" />
          <span className="mt-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7a7f8c]">Website admin</span>
        </Link>
        <nav className="space-y-0.5" aria-label="Admin">
          {link('/admin', 'Dashboard', 'dash')}
          {showLeads && link('/admin/leads', 'Leads', 'leads', newLeads)}
          {groups.map(([group, items]) => (
            <div key={group} className="pt-4">
              <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9a9eab]">{group}</p>
              {items.map(([key, label]) => link(`/admin/c/${key}`, label, key, key === 'testimonials' ? pendingReviews : 0))}
            </div>
          ))}
          <div className="pt-4">
            <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9a9eab]">Site</p>
            {link('/admin/media', 'Media', 'media')}
            {link('/admin/settings', 'Settings', 'settings')}
            {isAdmin && link('/admin/users', 'Users', 'users')}
            {link('/admin/trash', 'Trash', 'trash', 0, trashCount)}
            <a href="/" target="_blank" rel="noopener" className="flex items-center gap-3 rounded-lg px-3 py-2 text-[14px] text-[#3a3f4c] hover:bg-[#f4f4f6]">
              <Icon d={I.site} /> View website
            </a>
          </div>
        </nav>
      </aside>
      {open && <div className="fixed inset-0 z-30 bg-black/20 lg:hidden" onClick={() => setOpen(false)} aria-hidden />}
    </>
  );
}
