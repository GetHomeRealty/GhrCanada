'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Mail, Phone, socialIcons } from './Icons';
import { useSite } from '@/components/SiteProvider';
import AgentPhoto from './home/AgentPhoto';

// Our Team: name search + position filter, then 4-across agent cards in the
// homepage style (social icons appear when the photo is clicked).
export default function TeamGrid({ team, roles, photos }) {
  const site = useSite();
  const [q, setQ] = useState({ name: '', role: '' });
  const [applied, setApplied] = useState(q);
  const [page, setPage] = useState(1);
  const all = team.filter(
    (m) => (!applied.name || m.name.toLowerCase().includes(applied.name.toLowerCase())) && (!applied.role || m.role === applied.role),
  );
  // 20 agents per page, like the current site.
  const PER = 20;
  const pages = Math.max(1, Math.ceil(all.length / PER));
  const list = all.slice((page - 1) * PER, page * PER);
  const go = (p) => { setPage(p); document.getElementById('team-top')?.scrollIntoView({ behavior: 'smooth' }); };
  const box = 'h-12 w-full rounded-full border border-[#111]/15 bg-white shadow-[0_1px_2px_rgba(17,17,17,.06)] px-5 text-[15px] text-[#111] outline-none transition placeholder:text-[#111]/45 focus:border-[#111]/30 focus:bg-white';
  const lab = 'mb-1.5 block pl-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted';
  return (
    <>
      <form
        id="team-top"
        className="scroll-mt-24 grid items-end gap-3 rounded-2xl border border-[#111]/10 bg-white p-4 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.18)] sm:grid-cols-[5fr_5fr_2fr] md:p-5"
        onSubmit={(e) => { e.preventDefault(); setApplied(q); setPage(1); }}
      >
        <label>
          <span className={lab}>Quick search</span>
          <input value={q.name} onChange={(e) => setQ({ ...q, name: e.target.value })} placeholder="Any part of name" className={box} />
        </label>
        <label>
          <span className={lab}>Position</span>
          <select value={q.role} onChange={(e) => setQ({ ...q, role: e.target.value })} className={box}>
            <option value="">Any</option>
            {roles.map((r) => <option key={r}>{r}</option>)}
          </select>
        </label>
        <button className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-8 text-[15px] font-medium text-white shadow-sm transition hover:bg-brand-dark">Filter</button>
      </form>

      <p className="mt-8 text-[14px] text-muted">{all.length} {all.length === 1 ? 'agent' : 'agents'}</p>
      {all.length === 0 && <p className="mt-6 rounded-2xl bg-[#f4f2ee] p-8 text-center text-muted">No agents match your search.</p>}
      <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {list.map((m) => (
          <li key={m.slug} className="group">
            {/* Social icons appear when the photo is clicked/tapped, or on hover with a mouse. */}
            <AgentPhoto
              name={m.name}
              slug={m.slug}
              photo={photos[m.slug]}
              links={Object.entries(site.social).map(([k, brand]) => [k, m.social?.[k] || brand, m.social?.[k] ? `${m.name} on ${k}` : `Get Home Realty on ${k}`])}
            />
            <h2 className="mt-3 font-modern text-[16px] font-normal leading-snug sm:text-[17px] tracking-tight text-[#111]"><Link href={`/profile/${m.slug}`} className="hover:text-brand">{m.name}</Link></h2>
            <p className="mt-0.5 text-[13px] text-muted">{m.role}</p>
            <div className="mt-2.5 space-y-0.5 border-t border-[#111]/10 pt-2.5 text-[12px] text-[#111] sm:text-[13px]">
              {m.email && <p className="flex items-start gap-2 sm:items-center sm:truncate"><Mail className="mt-2 h-3.5 w-3.5 shrink-0 text-brand sm:mt-0" /><a href={`mailto:${m.email}`} className="min-w-0 py-1.5 leading-snug [overflow-wrap:anywhere] hover:text-brand sm:truncate">{m.email}</a></p>}
              {m.phone && <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 shrink-0 text-brand" /><a href={`tel:${m.phone.replace(/[^\d+]/g, '')}`} className="py-1.5 hover:text-brand">{m.phone}</a></p>}
            </div>
          </li>
        ))}
      </ul>
      {pages > 1 && (
        <nav aria-label="Team pages" className="mt-10 flex flex-wrap justify-center gap-1.5">
          <button type="button" onClick={() => go(page - 1)} disabled={page === 1} aria-label="Previous page" className="h-10 min-w-10 rounded-full border border-[#111]/15 bg-white px-3 text-[14px] font-medium text-[#111] transition hover:border-[#111] disabled:pointer-events-none disabled:opacity-30">‹</button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => go(p)}
              aria-current={p === page ? 'page' : undefined}
              className={`h-10 min-w-10 rounded-full px-3 text-[14px] font-medium transition ${p === page ? 'bg-[#111] text-white' : 'text-[#111] hover:bg-[#f4f2ee]'}`}
            >
              {p}
            </button>
          ))}
          <button type="button" onClick={() => go(page + 1)} disabled={page === pages} aria-label="Next page" className="h-10 min-w-10 rounded-full border border-[#111]/15 bg-white px-3 text-[14px] font-medium text-[#111] transition hover:border-[#111] disabled:pointer-events-none disabled:opacity-30">›</button>
        </nav>
      )}
    </>
  );
}
