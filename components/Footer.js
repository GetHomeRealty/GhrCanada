'use client';
import Link from 'next/link';
import { useState } from 'react';
import { site, fullAddress } from '@/lib/site';
import { Phone, Mail, Pin, WhatsApp, Arrow, socialIcons } from './Icons';

const cols = [
  [['City of Toronto', '/properties?place=Toronto'], ['City of Vaughan', '/properties?place=Vaughan'], ['City of Mississauga', '/properties?place=Mississauga'], ['City of Caledon', '/properties?place=Caledon']],
  [['Mortgage Calculator', '/calculator/mortgage-calculator'], ['Land Transfer Tax Calculator', '/calculator/land-transfer-tax-calculator'], ['CMHC Calculator', '/calculator/cmhc-calculator'], ['Mortgage Affordability Calculator', '/calculator/mac-calculator']],
  [['Residential', '/properties?property_type=Residential'], ['Condo', '/properties?property_type=Condo'], ['Commercial', '/properties?property_type=Commercial'], ['Pre-Construction', '/pre-construction']],
];

function Newsletter() {
  const [state, setState] = useState('idle');
  async function submit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget).entries());
    setState('sending');
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: d.email, city: d.city, website: d.website, form: 'Newsletter', page: location.href, consent: true }),
    }).catch(() => null);
    setState(res?.ok ? 'done' : 'error');
  }
  if (state === 'done') return <p role="status" className="rounded-lg border border-white/20 bg-coal-soft p-4 text-sm text-white">Thanks for subscribing!</p>;
  const field = 'h-12 w-full rounded-md border border-white/15 bg-white/[0.06] px-4 text-[15px] text-white placeholder:text-white/60 outline-none transition focus:border-brand focus:bg-white/10';
  return (
    <form onSubmit={submit}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <input name="email" type="email" required aria-label="Your email" placeholder="Enter your email id" className={field} />
        <input name="city" aria-label="Desired neighbourhood" placeholder="Desired Neighbourhood/Neighbourhoods" className={field} />
        <button disabled={state === 'sending'} className="group/sub flex h-12 items-center justify-center gap-2 rounded-md bg-brand px-6 text-[14px] font-semibold uppercase tracking-wide text-white transition hover:bg-brand-dark disabled:opacity-60">
          Subscribe<Arrow className="h-4 w-4 transition group-hover/sub:translate-x-1" />
        </button>
      </div>
      {state === 'error' && <p className="pt-2 text-xs text-white">Could not subscribe. Please try again.</p>}
    </form>
  );
}

const colTitles = ['Cities', 'Calculators', 'Property Types'];
const socialNames = { instagram: 'Instagram', linkedin: 'LinkedIn', facebook: 'Facebook', tiktok: 'TikTok', youtube: 'YouTube' };

// Same arrangement as the current site. Tile row: Instagram, LinkedIn, photo,
// Facebook, photo, TikTok, YouTube, sitting half over the black band.
// Below it: logo | newsletter on the first row, contact | three link columns on the second.
export default function Footer({ logo, socialPhotos = [], socialTiles = {} }) {
  const row = ['instagram', 'linkedin', socialPhotos[0] ?? 'photo', 'facebook', socialPhotos[1] ?? 'photo', 'tiktok', 'youtube'];
  return (
    <footer className="mt-[90px]">
      <ul className="relative z-10 -mb-[9vw] grid grid-cols-5 px-3 md:-mb-[6vw] md:grid-cols-7">
        {row.map((t, i) => {
          if (!(t in site.social)) {
            return (
              <li key={i} className="group/ph relative hidden aspect-[265/234] overflow-hidden bg-gradient-to-br from-[#7d8a99] to-[#2c3440] md:block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {t !== 'photo' && <img src={t} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover/ph:scale-110" />}
              </li>
            );
          }
          const I = socialIcons[t];
          return (
            <li key={i}>
              <a href={site.social[t]} target="_blank" rel="noopener" aria-label={`Get Home Realty on ${socialNames[t]}`} className={`group/tile relative flex aspect-[265/234] flex-col items-center justify-center overflow-hidden text-white transition duration-300 hover:bg-brand ${i % 2 ? 'bg-coal' : 'bg-coal-soft'}`}>
                {/* Icon lifts and the network name fades in under it on hover. */}
                <I className="h-[34%] w-[34%] max-h-14 transition duration-300 group-hover/tile:-translate-y-2 group-hover/tile:scale-110" />
                <span className="absolute bottom-[16%] hidden text-[11px] font-semibold uppercase tracking-[2px] opacity-0 transition duration-300 group-hover/tile:opacity-100 md:block">Follow on {socialNames[t]}</span>
                <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-white/70 transition duration-300 group-hover/tile:scale-x-100" aria-hidden />
              </a>
            </li>
          );
        })}
      </ul>
      <div className="bg-gradient-to-b from-black via-[#0b0c0f] to-coal text-white">
        <div className="mx-auto max-w-[1320px] px-6 pb-10 pt-[calc(9vw+2rem)] md:pt-[calc(6vw+3.6rem)]">
          {/* Newsletter panel */}
          <div className="grid items-center gap-x-10 gap-y-6 rounded-xl border border-white/10 bg-white/[0.04] p-6 lg:grid-cols-[1fr_2fr] lg:p-8">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[2px] text-brand">Stay in the loop</p>
              <p className="mt-1 text-[22px] font-semibold leading-tight">Subscribe to newsletter</p>
              <p className="mt-1.5 text-[14px] text-white/65">New listings and market news for the neighbourhoods you choose.</p>
            </div>
            <Newsletter />
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-10 lg:grid-cols-[1.25fr_3fr]">
            <div>
              <div className="[&_a]:pt-0 [&_img]:h-[76px]">{logo}</div>
              <ul className="mt-6 space-y-3 text-[15px]">
                <li className="flex items-start gap-3 leading-snug text-white/85"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand"><Pin className="h-4 w-4" /></span><span className="pt-1">{fullAddress}</span></li>
                <li><a href={site.phoneHref} className="group/c flex items-center gap-3 font-semibold hover:text-brand"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand transition group-hover/c:bg-brand group-hover/c:text-white"><Phone className="h-4 w-4" /></span>{site.phone}</a></li>
                <li><a href={site.whatsapp} className="group/c flex items-center gap-3 font-semibold hover:text-brand"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand transition group-hover/c:bg-brand group-hover/c:text-white"><WhatsApp className="h-4 w-4" /></span>{site.mobile}</a></li>
                <li><a href={`mailto:${site.email}`} className="group/c flex items-center gap-3 font-semibold hover:text-brand"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand transition group-hover/c:bg-brand group-hover/c:text-white"><Mail className="h-4 w-4" /></span>{site.emailLabel}</a></li>
              </ul>
              <div className="mt-6 flex gap-2.5">
                {['facebook', 'linkedin', 'instagram', 'tiktok', 'youtube'].map((k) => {
                  const I = socialIcons[k];
                  return <a key={k} href={site.social[k]} target="_blank" rel="noopener" aria-label={socialNames[k]} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition hover:-translate-y-0.5 hover:border-brand hover:bg-brand"><I className="h-4 w-4" /></a>;
                })}
              </div>
            </div>
            <div className="grid content-start gap-8 text-[15px] sm:grid-cols-3">
              {cols.map((c, i) => (
                <div key={i}>
                  <p className="mb-4 text-[13px] font-bold uppercase tracking-[2px] text-white after:mt-2 after:block after:h-[2px] after:w-8 after:bg-brand">{colTitles[i]}</p>
                  <ul className="space-y-3">
                    {c.map(([label, href]) => (
                      <li key={href}>
                        <Link href={href} className="group/l inline-flex items-center text-white/75 transition hover:text-white">
                          <span className="h-px w-0 bg-brand transition-all duration-300 group-hover/l:mr-2 group-hover/l:w-4" aria-hidden />{label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 bg-coal text-white">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-2 px-6 py-[8px] text-[14px] font-semibold">
          <div>
            <p className="space-x-2.5 [&_a]:whitespace-nowrap">
              <Link href="/terms-and-conditions" className="hover:underline">Terms of Service</Link><span>|</span>
              <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link><span>|</span>
              <Link href="/cookie-policy" className="hover:underline">Cookie Policy</Link><span>|</span>
              <a href={site.crmLogin} className="hover:underline">CRM Login</a>
            </p>
            <p>©{new Date().getFullYear()} www.gethomerealty.ca. All rights reserved</p>
          </div>
          <p className="text-[13px] font-bold">MLS® trusted listings from Toronto Regional Real Estate Board</p>
        </div>
      </div>
    </footer>
  );
}
