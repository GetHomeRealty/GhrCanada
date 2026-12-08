'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Mail, Phone, socialIcons } from './Icons';
import { site } from '@/lib/site';

// Our Team: name search + position filter, then 4-across agent cards with
// the red social strip on the photo, like the current site.
export default function TeamGrid({ team, roles, photos }) {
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
  const box = 'h-[59px] w-full border border-[#ced4da] bg-white px-3 text-[13px] outline-none focus:border-brand';
  return (
    <>
      <form
        id="team-top"
        className="scroll-mt-24 grid gap-x-6 gap-y-3 sm:grid-cols-[5fr_5fr_2fr]"
        onSubmit={(e) => { e.preventDefault(); setApplied(q); setPage(1); }}
      >
        <label className="text-[13px] font-bold uppercase leading-5 text-[#4a4a4a]">
          Quick search
          <input value={q.name} onChange={(e) => setQ({ ...q, name: e.target.value })} placeholder="Any part of name" className={`${box} mt-0.5 font-normal normal-case`} />
        </label>
        <label className="text-[13px] font-bold uppercase leading-5 text-[#4a4a4a]">
          Position
          <select value={q.role} onChange={(e) => setQ({ ...q, role: e.target.value })} className={`${box} mt-0.5 font-normal normal-case`}>
            <option value="">Any</option>
            {roles.map((r) => <option key={r}>{r}</option>)}
          </select>
        </label>
        <button className="h-[59px] self-end bg-brand text-[13px] font-semibold uppercase text-white hover:bg-brand-dark">Filter</button>
      </form>

      {all.length === 0 &&<p className="mt-[30px] text-center text-muted">No agents match your search.</p>}
      <ul className="mt-[30px] grid grid-cols-1 gap-x-5 gap-y-[29px] min-[480px]:grid-cols-2 lg:grid-cols-4">
        {list.map((m) => (
          <li key={m.slug}>
            <div className="relative">
              <Link href={`/profile/${m.slug}`} className="block aspect-[320/291] overflow-hidden bg-[#e8e8e8]">
                {photos[m.slug] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photos[m.slug]} alt={m.name} loading="lazy" className="h-full w-full object-cover object-top" />
                ) : (
                  <span className="flex h-full items-center justify-center text-5xl font-light text-[#b5b5b5]">{m.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}</span>
                )}
              </Link>
              <ul className="absolute bottom-0 left-0 w-[37px] bg-coal/90 px-[5px] py-2.5">
                {Object.entries(site.social).map(([k, brand], i, a) => {
                  // The agent's own page where they have one, otherwise the brokerage's.
                  const href = m.social?.[k] || brand;
                  const I = socialIcons[k];
                  return (
                    <li key={k} className={i < a.length - 1 ? 'mb-[5px] border-b border-white pb-[5px]' : ''}>
                      <a href={href} target="_blank" rel="noopener" aria-label={m.social?.[k] ? `${m.name} on ${k}` : `Get Home Realty on ${k}`} className="flex h-[27px] items-center justify-center text-white hover:opacity-75"><I className="h-3.5 w-3.5" /></a>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="bg-white p-[15px] shadow-[0_0_13px_1px_rgba(0,0,0,0.1)]">
              <h2 className="text-[14px] font-semibold leading-[17px] text-[#4a4a4a]"><Link href={`/profile/${m.slug}`} className="hover:text-brand">{m.name}</Link></h2>
              <p className="mt-1 text-[13px] leading-5 text-[#64686a]">{m.role}</p>
              <p className="mt-1 flex items-center gap-2 truncate text-[13px] font-semibold leading-6 text-[#4a4a4a]"><Mail className="h-3.5 w-3.5 shrink-0 text-brand" /><a href={`mailto:${m.email}`} className="truncate hover:text-brand">{m.email}</a></p>
              <p className="flex items-center gap-2 text-[13px] font-semibold leading-6 text-[#4a4a4a]"><Phone className="h-3.5 w-3.5 shrink-0 text-brand" /><a href={`tel:${m.phone.replace(/[^\d+]/g, '')}`} className="hover:text-brand">{m.phone}</a></p>
            </div>
          </li>
        ))}
      </ul>
      {pages > 1 && (
        <nav aria-label="Team pages" className="mt-10 flex flex-wrap justify-center gap-1.5">
          <button type="button" onClick={() => go(page - 1)} disabled={page === 1} aria-label="Previous page" className="h-10 min-w-10 border border-[#dee2e6] bg-white px-3 text-[14px] text-[#4a4a4a] hover:border-brand hover:text-brand disabled:pointer-events-none disabled:opacity-40">‹</button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => go(p)}
              aria-current={p === page ? 'page' : undefined}
              className={`h-10 min-w-10 border px-3 text-[14px] ${p === page ? 'border-brand bg-brand text-white' : 'border-[#dee2e6] bg-white text-[#4a4a4a] hover:border-brand hover:text-brand'}`}
            >
              {p}
            </button>
          ))}
          <button type="button" onClick={() => go(page + 1)} disabled={page === pages} aria-label="Next page" className="h-10 min-w-10 border border-[#dee2e6] bg-white px-3 text-[14px] text-[#4a4a4a] hover:border-brand hover:text-brand disabled:pointer-events-none disabled:opacity-40">›</button>
        </nav>
      )}
    </>
  );
}
