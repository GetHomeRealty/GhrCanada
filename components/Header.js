'use client';
import Link from 'next/link';
import { useState } from 'react';
import { nav } from '@/lib/site';
import { useSite } from '@/components/SiteProvider';
import { Phone, Mail, Chevron, Arrow, socialIcons, menuIcons } from './Icons';

// Internal links use next/link; external ones open in a new tab.
function MenuLink({ l, className, onClick }) {
  const body = l.desc ? (
    <>
      <span className="block font-semibold">{l.label}</span>
      <span className="block text-[12px] font-normal leading-[16px] text-[#6b6b6b]">{l.desc}</span>
    </>
  ) : l.label;
  if (l.external) return <a href={l.href} target="_blank" rel="noopener" className={className}>{body}</a>;
  return <Link href={l.href} onClick={onClick} className={className}>{body}</Link>;
}

// Same layout as the current site: logo on the left; social icons, phone,
// email and LOG IN on the top row; the menu on the row below.
export default function Header({ logo }) {
  const site = useSite();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-between gap-6 px-4 py-2 sm:px-8 xl:h-[137px] xl:px-[78px] xl:py-0">
        {logo}
        <div className="hidden flex-col items-end gap-2 xl:flex">
          {/* Same sizes as the current site: 17px contact row with a hairline under it, 15px menu. */}
          <div className="flex items-center gap-5 border-b border-ink/15 pb-2.5 pl-[70px] text-[15px] min-[1440px]:text-[17px]">
            <div className="flex items-center gap-[18px] text-brand">
              {Object.entries(site.social).map(([k, href]) => {
                const I = socialIcons[k];
                return <a key={k} href={href} target="_blank" rel="noopener" aria-label={k} className="hover:opacity-70"><I className="h-[19px] w-[19px]" /></a>;
              })}
            </div>
            <span className="h-9 w-px bg-ink/30" />
            <a href={site.phoneHref} className="flex items-center gap-1.5 hover:text-brand"><Phone className="h-[17px] w-[17px] text-brand" />{site.phone}</a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-brand"><Mail className="h-[17px] w-[17px] text-brand" />{site.emailLabel}</a>
            <a href={site.crmLogin} className="rounded-[9px] bg-brand px-6 py-1 text-[14px] font-semibold uppercase text-white hover:bg-brand-dark">Log in</a>
          </div>
          <nav aria-label="Main">
            <ul className="flex items-center text-[13px] font-medium uppercase min-[1440px]:text-[15px]">
              {nav.map((item) => (
                <li key={item.label} className="group relative">
                  {item.href ? (
                    <Link href={item.href} className="block whitespace-nowrap px-2.5 py-2 hover:text-brand">{item.label}</Link>
                  ) : (
                    <>
                      <button className="flex items-center whitespace-nowrap px-2.5 py-2 uppercase hover:text-brand" aria-haspopup="true">
                        {item.label}<Chevron className="h-3.5 w-3.5 text-brand" />
                      </button>
                      {item.groups ? (
                        // Mega menu: the tools as icon cards on a tinted panel, the reference
                        // links in columns beside it, and a contact strip along the bottom.
                        <div className="invisible absolute right-0 top-full z-50 w-[1040px] translate-y-2 overflow-hidden rounded-b-xl border-t-[3px] border-brand bg-white normal-case opacity-0 shadow-[0_24px_60px_rgba(0,0,0,0.22)] transition duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                          <div className="grid grid-cols-[430px_1fr]">
                            {item.groups.filter((g) => g.links.some((c) => c.desc)).map((g) => (
                              <div key={g.title} className="bg-[#fbf3f3] p-5">
                                <p className="mb-2 px-2 text-[12px] font-bold uppercase tracking-[2px] text-brand">Free {g.title}</p>
                                <ul>
                                  {g.links.map((c) => {
                                    const I = menuIcons[c.icon];
                                    const Tag = c.external ? 'a' : Link;
                                    return (
                                      <li key={c.href}>
                                        <Tag href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener' } : {})} className="group/tool flex items-center gap-3 rounded-lg px-2 py-2 transition hover:bg-white hover:shadow-[0_4px_14px_rgba(0,0,0,0.1)]">
                                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-brand shadow-sm transition group-hover/tool:bg-brand group-hover/tool:text-white">
                                            {I ? <I className="h-5 w-5" /> : null}
                                          </span>
                                          <span className="min-w-0 flex-1">
                                            <span className="block text-[14.5px] font-semibold text-ink group-hover/tool:text-brand">{c.label}</span>
                                            <span className="block text-[12px] leading-[16px] text-[#6b6b6b]">{c.desc}</span>
                                          </span>
                                          <Arrow className="h-4 w-4 shrink-0 -translate-x-1 text-brand opacity-0 transition group-hover/tool:translate-x-0 group-hover/tool:opacity-100" />
                                        </Tag>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            ))}
                            <div className="columns-2 gap-x-8 p-6">
                              {item.groups.filter((g) => !g.links.some((c) => c.desc)).map((g) => (
                                <div key={g.title} className="mb-5 break-inside-avoid">
                                  <p className="mb-1.5 border-b border-ink/10 pb-1.5 text-[12px] font-bold uppercase tracking-[1.5px] text-brand">{g.title}</p>
                                  <ul>
                                    {g.links.map((c) => (
                                      <li key={c.href}><MenuLink l={c} className="block py-[5px] text-[13.5px] transition hover:translate-x-1 hover:text-brand" /></li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center justify-between bg-[#1a1a1a] px-6 py-3 text-[13.5px] text-white">
                            <span>Not sure which tool you need? Talk to one of our agents.</span>
                            <span className="flex items-center gap-5">
                              <a href={site.phoneHref} className="flex items-center gap-1.5 font-semibold hover:text-[#ff8a8a]"><Phone className="h-4 w-4 text-[#ff5a5a]" />{site.phone}</a>
                              <Link href="/contact" className="rounded-full bg-brand px-4 py-1.5 text-[12.5px] font-semibold uppercase hover:bg-brand-dark">Contact us</Link>
                            </span>
                          </div>
                        </div>
                      ) : (
                        <ul className="invisible absolute right-0 top-full z-50 w-64 border-t-2 border-brand bg-white py-2 normal-case opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <MenuLink l={c} className="block px-4 py-2 text-sm hover:bg-brand hover:text-white" />
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <button
          className="rounded-md bg-brand px-3 py-2 text-sm font-semibold text-white xl:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="max-h-[75vh] overflow-y-auto border-t border-ink/10 bg-white xl:hidden" aria-label="Mobile">
          <ul className="px-4 py-3 sm:px-8">
            {nav.map((item) => (
              <li key={item.label} className="border-b border-ink/5 py-1">
                {item.href ? (
                  <Link href={item.href} onClick={() => setOpen(false)} className="block py-2 text-sm font-semibold uppercase">{item.label}</Link>
                ) : (
                  <details>
                    <summary className="cursor-pointer py-2 text-sm font-semibold uppercase">{item.label}</summary>
                    {item.groups ? (
                      item.groups.map((g) => (
                        <div key={g.title} className="pb-2 pl-3">
                          <p className="pt-1 text-xs font-bold uppercase text-brand">{g.title}</p>
                          <ul>
                            {g.links.map((c) => (
                              <li key={c.href}><MenuLink l={c} onClick={() => setOpen(false)} className="block py-1.5 text-sm text-muted" /></li>
                            ))}
                          </ul>
                        </div>
                      ))
                    ) : (
                      <ul className="pb-2 pl-3">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <MenuLink l={c} onClick={() => setOpen(false)} className="block py-1.5 text-sm text-muted" />
                          </li>
                        ))}
                      </ul>
                    )}
                  </details>
                )}
              </li>
            ))}
            <li className="flex flex-wrap gap-3 pt-3 text-sm">
              <a href={site.phoneHref} className="btn-brand">Call {site.phone}</a>
              <a href={site.crmLogin} className="btn-ghost">Log in</a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
