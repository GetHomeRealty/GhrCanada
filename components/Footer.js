'use client';
import Link from 'next/link';
import { useSite } from '@/components/SiteProvider';
import { Phone, Mail, Pin, WhatsApp, socialIcons } from './Icons';
import { openCookieSettings } from './consent';

const cols = [
  [['City of Toronto', '/properties?place=Toronto'], ['City of Vaughan', '/properties?place=Vaughan'], ['City of Mississauga', '/properties?place=Mississauga'], ['City of Caledon', '/properties?place=Caledon']],
  [['Mortgage Calculator', '/calculator/mortgage-calculator'], ['Land Transfer Tax Calculator', '/calculator/land-transfer-tax-calculator'], ['CMHC Calculator', '/calculator/cmhc-calculator'], ['Mortgage Affordability Calculator', '/calculator/mac-calculator']],
  [['Residential', '/properties?property_type=Residential'], ['Condo', '/properties?property_type=Condo'], ['Commercial', '/properties?property_type=Commercial'], ['Pre-Construction', '/pre-construction']],
];

const colTitles = ['Cities', 'Calculators', 'Property Types'];
const socialNames = { instagram: 'Instagram', linkedin: 'LinkedIn', facebook: 'Facebook', youtube: 'YouTube' };

// Top: a "Follow us" bar with the four social networks as matching buttons.
// Below it: newsletter panel, then contact | three link columns.
// (socialPhotos / socialTiles are still accepted from the layout but no longer shown.)
const socialOrder = ['instagram', 'facebook', 'linkedin', 'youtube'];

// eslint-disable-next-line no-unused-vars
export default function Footer({ logo, socialPhotos = [], socialTiles = {} }) {
  const site = useSite();
  return (
    <footer className="mt-8 md:mt-12">
      {/* Red accent line, same gradient as the header's contact bar */}
      <div className="h-1 bg-gradient-to-r from-[#8e0c18] via-brand to-[#e8323f]" aria-hidden />
      <div className="relative overflow-hidden bg-gradient-to-b from-black via-[#0b0c0f] to-coal text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[380px] w-[380px] rounded-full bg-brand/15 blur-[110px]" aria-hidden />
        <div className="relative mx-auto max-w-[1320px] px-6 pb-10 pt-8 md:pt-12">
          {/* Follow us */}
          <div className="mb-10 flex flex-col items-center justify-between gap-5 border-b border-white/10 pb-10 md:flex-row">
            <div className="text-center md:text-left">
              <p className="text-[12px] font-bold uppercase tracking-[2px] text-brand">Follow us</p>
              <p className="mt-1 text-[22px] font-semibold leading-tight">New listings, market tips <span className="text-[#ff5a66]">and videos</span></p>
            </div>
            <ul className="grid w-full grid-cols-2 gap-3 sm:w-auto sm:grid-cols-4">
              {socialOrder.filter((k) => site.social[k]).map((k) => {
                const I = socialIcons[k];
                return (
                  <li key={k}>
                    <a href={site.social[k]} target="_blank" rel="noopener" aria-label={`Get Home Realty on ${socialNames[k]}`} className="group/s flex h-12 items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] py-1 pl-1.5 pr-5 text-[14px] font-semibold transition hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:shadow-[0_8px_20px_rgba(196,20,36,0.4)]">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand transition group-hover/s:bg-white group-hover/s:text-brand"><I className="h-[17px] w-[17px]" /></span>{socialNames[k]}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-10 lg:grid-cols-[1.25fr_3fr]">
            <div>
              <div className="[&_a]:pt-0 [&_img]:h-[76px]">{logo}</div>
              <ul className="mt-6 space-y-3 text-[15px]">
                <li className="flex items-start gap-3 leading-snug text-white/85"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand"><Pin className="h-4 w-4" /></span><span className="pt-1">{site.fullAddress}</span></li>
                <li><a href={site.phoneHref} className="group/c flex items-center gap-3 font-semibold hover:text-brand"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand transition group-hover/c:bg-brand group-hover/c:text-white"><Phone className="h-4 w-4" /></span>{site.phone}</a></li>
                <li><a href={site.whatsapp} className="group/c flex items-center gap-3 font-semibold hover:text-brand"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand transition group-hover/c:bg-brand group-hover/c:text-white"><WhatsApp className="h-4 w-4" /></span>{site.mobile}</a></li>
                <li><a href={`mailto:${site.email}`} className="group/c flex items-center gap-3 font-semibold hover:text-brand"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand transition group-hover/c:bg-brand group-hover/c:text-white"><Mail className="h-4 w-4" /></span>{site.emailLabel}</a></li>
              </ul>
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
      <div className="border-t border-white/15 bg-[#9c101c] text-white">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-2 px-6 pb-20 pt-3 text-[14px] font-semibold lg:pb-3 lg:pr-24 2xl:pr-6">
          <div className="min-w-0">
            <p className="flex flex-wrap gap-x-2.5 gap-y-1 [&_a]:whitespace-nowrap">
              <Link href="/terms-and-conditions" className="hover:underline">Terms of Service</Link><span>|</span>
              <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link><span>|</span>
              <Link href="/cookie-policy" className="hover:underline">Cookie Policy</Link><span>|</span>
              <button type="button" onClick={openCookieSettings} className="whitespace-nowrap font-semibold hover:underline">Cookie Settings</button><span>|</span>
              <a href={site.crmLogin} className="hover:underline">CRM Login</a><span>|</span>
              <a href="/admin" rel="nofollow" className="hover:underline">Manage Website</a>
            </p>
            <p>©{new Date().getFullYear()} {site.legalName || 'Get Home Realty Inc., Brokerage'}. All rights reserved</p>
          </div>
          <p className="text-[13px] font-bold">MLS® trusted listings from Toronto Regional Real Estate Board</p>
        </div>
      </div>
    </footer>
  );
}
