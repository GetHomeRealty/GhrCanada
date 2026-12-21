'use client';
import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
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

// Which menu item the current page belongs to (for the red underline).
function isActive(item, path) {
  const base = (h) => h.split('?')[0];
  if (item.href) return item.href === '/' ? path === '/' : path.startsWith(base(item.href));
  const links = item.children ?? item.groups?.flatMap((g) => g.links) ?? [];
  return links.some((c) => !c.external && base(c.href) !== '/' && path.startsWith(base(c.href)));
}

// Menu item: bold label with a red underline that grows on hover and stays on the active page.
const navItem = (active) =>
  `relative flex items-center whitespace-nowrap px-2.5 py-2 uppercase transition-colors hover:text-brand after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-[2.5px] after:origin-left after:rounded-full after:bg-brand after:transition-transform after:duration-300 group-hover:after:scale-x-100 ${active ? 'text-brand after:scale-x-100' : 'after:scale-x-0'}`;

// Logo on the left; on the right a red contact bar hanging from the top edge
// (social icons, phone, email, LOG IN) and the menu with a CTA below it.
export default function Header({ logo }) {
  const site = useSite();
  const path = usePathname() || '/';
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-white shadow-[0_4px_18px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between gap-6 px-4 py-2 sm:px-8 xl:h-[137px] xl:items-stretch xl:px-[60px] xl:py-0 min-[1440px]:px-[78px]">
        <div className="flex min-w-0 items-center">{logo}</div>
        <div className="hidden flex-col items-end justify-between pb-3 xl:flex">
          <div className="flex items-center gap-4 rounded-b-2xl bg-gradient-to-r from-[#dc3d4a] via-[#e4525e] to-[#ec6872] py-2 pl-5 pr-2 text-[14px] text-white shadow-[0_6px_16px_rgba(196,20,36,0.28)] min-[1440px]:gap-5 min-[1440px]:text-[15.5px]">
            <div className="flex items-center gap-1.5">
              {Object.entries(site.social).map(([k, href]) => {
                const I = socialIcons[k];
                return <a key={k} href={href} target="_blank" rel="noopener" aria-label={k} className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition hover:bg-white hover:text-brand"><I className="h-[15px] w-[15px]" /></a>;
              })}
            </div>
            <span className="h-6 w-px bg-white/35" />
            <a href={site.phoneHref} className="flex items-center gap-1.5 font-semibold hover:text-white/80"><Phone className="h-[16px] w-[16px]" />{site.phone}</a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-white/80"><Mail className="h-[16px] w-[16px]" />{site.emailLabel}</a>
            <a href={site.crmLogin} className="rounded-xl bg-white px-5 py-1.5 text-[13px] font-bold uppercase tracking-wide text-brand shadow-sm transition hover:bg-[#fff1f1]">Log in</a>
          </div>
          <nav aria-label="Main" className="flex items-center gap-2">
            <ul className="flex items-center text-[13px] font-semibold tracking-[0.2px] text-ink min-[1600px]:text-[14.5px]">
              {nav.map((item) => (
                <li key={item.label} className="group relative">
                  {item.href ? (
                    <Link href={item.href} aria-current={isActive(item, path) ? 'page' : undefined} className={navItem(isActive(item, path))}>{item.label}</Link>
                  ) : (
                    <>
                      <button className={navItem(isActive(item, path))} aria-haspopup="true">
                        {item.label}<Chevron className="h-3.5 w-3.5 text-brand transition-transform duration-200 group-hover:rotate-180" />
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
            <Link href="/show-my-property-value" className="ml-1 hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-4 py-2 text-[13px] font-bold uppercase text-white shadow-[0_6px_14px_rgba(196,20,36,0.35)] transition hover:-translate-y-0.5 hover:bg-brand-dark min-[1600px]:flex min-[1600px]:text-[13.5px]">
              Home value <Arrow className="h-4 w-4" />
            </Link>
          </nav>
        </div>
        {/* Phones/tablets: quick-call button and menu button */}
        <div className="flex items-center gap-2 xl:hidden">
          <a href={site.phoneHref} aria-label={`Call ${site.phone}`} className="flex h-10 w-10 items-center justify-center rounded-full border border-brand/25 bg-[#fff1f1] text-brand transition active:scale-95">
            <Phone className="h-[18px] w-[18px]" />
          </a>
          <button
            className="flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-[#dc3d4a] to-brand px-4 text-sm font-semibold text-white shadow-[0_6px_14px_rgba(196,20,36,0.3)] transition active:scale-95"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span className="relative block h-3 w-4" aria-hidden>
              <span className={`absolute left-0 h-[2px] w-4 rounded bg-white transition-all duration-300 ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-[5px] h-[2px] w-4 rounded bg-white transition-opacity duration-200 ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 h-[2px] w-4 rounded bg-white transition-all duration-300 ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
            </span>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      {/* Red accent line along the bottom on phones/tablets (doesn't change the header height) */}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#dc3d4a] via-[#e4525e] to-[#ec6872] xl:hidden" aria-hidden />
      {open && (
        <nav id="mobile-nav" className="max-h-[calc(100svh-80px)] overflow-y-auto border-t border-ink/10 bg-gradient-to-b from-white to-[#fff5f5] xl:hidden" aria-label="Mobile">
          <ul className="px-4 py-3 sm:px-8">
            {nav.map((item) => {
              const active = isActive(item, path);
              const row = `relative flex items-center justify-between rounded-lg py-2.5 pl-3 pr-2 text-[14px] font-semibold uppercase ${active ? 'bg-[#fdecee] text-brand before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-full before:bg-brand' : 'text-ink'}`;
              return (
                <li key={item.label} className="border-b border-ink/5 py-1 last:border-0">
                  {item.href ? (
                    <Link href={item.href} onClick={() => setOpen(false)} aria-current={active ? 'page' : undefined} className={row}>{item.label}</Link>
                  ) : (
                    <details className="group/d" open={active || undefined}>
                      <summary className={`${row} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
                        {item.label}<Chevron className="h-4 w-4 text-brand transition-transform duration-200 group-open/d:rotate-180" />
                      </summary>
                      {item.groups ? (
                        item.groups.map((g) => (
                          <div key={g.title} className="pb-2 pl-4">
                            <p className="pt-2 text-[11px] font-bold uppercase tracking-[1.5px] text-brand">{g.title}</p>
                            <ul>
                              {g.links.map((c) => (
                                <li key={c.href}><MenuLink l={c} onClick={() => setOpen(false)} className="block border-l-2 border-ink/10 py-1.5 pl-3 text-sm text-[#555] active:border-brand active:text-brand" /></li>
                              ))}
                            </ul>
                          </div>
                        ))
                      ) : (
                        <ul className="pb-2 pl-4 pt-1">
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <MenuLink l={c} onClick={() => setOpen(false)} className="block border-l-2 border-ink/10 py-1.5 pl-3 text-sm text-[#555] active:border-brand active:text-brand" />
                            </li>
                          ))}
                        </ul>
                      )}
                    </details>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mx-4 mb-4 rounded-2xl bg-gradient-to-r from-[#dc3d4a] via-[#e4525e] to-[#ec6872] p-4 text-white sm:mx-8">
            <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
              <a href={site.phoneHref} className="flex items-center justify-center gap-1.5 rounded-full bg-white py-2.5 text-brand"><Phone className="h-4 w-4" />Call us</a>
              <Link href="/show-my-property-value" onClick={() => setOpen(false)} className="flex items-center justify-center gap-1.5 rounded-full border border-white/60 py-2.5">Home value <Arrow className="h-4 w-4" /></Link>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {Object.entries(site.social).map(([k, href]) => {
                  const I = socialIcons[k];
                  return <a key={k} href={href} target="_blank" rel="noopener" aria-label={k} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20"><I className="h-4 w-4" /></a>;
                })}
              </div>
              <a href={site.crmLogin} className="rounded-full bg-white/20 px-4 py-1.5 text-[13px] font-bold uppercase">Log in</a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
