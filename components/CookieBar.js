'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { readConsent, saveConsent } from './consent';

function Toggle({ on, onChange, disabled, label }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={() => onChange?.(!on)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${on ? 'bg-brand' : 'bg-[#cfd2d9]'} ${disabled ? 'cursor-not-allowed opacity-60' : ''}`}>
      <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition ${on ? 'translate-x-[22px]' : 'translate-x-[2px]'}`} />
    </button>
  );
}

const btn = 'inline-flex h-11 items-center justify-center whitespace-nowrap rounded-md px-5 text-[14px] font-semibold transition';

// Cookie notice at the bottom of the page until the visitor chooses. "Customize" opens
// switches per kind of cookie. The footer's "Cookie settings" link opens it again.
export default function CookieBar() {
  const [show, setShow] = useState(false);
  const [panel, setPanel] = useState(false);
  const [media, setMedia] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    if (!readConsent()) setShow(true);
    const reopen = () => {
      const c = readConsent();
      setMedia(Boolean(c?.media));
      setAnalytics(Boolean(c?.analytics));
      setShow(true);
      setPanel(true);
    };
    window.addEventListener('ghr-cookie-settings', reopen);
    return () => window.removeEventListener('ghr-cookie-settings', reopen);
  }, []);

  useEffect(() => {
    if (!panel) return;
    const key = (e) => e.key === 'Escape' && setPanel(false);
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [panel]);

  const choose = (c) => { saveConsent(c); setPanel(false); setShow(false); };
  if (!show) return null;

  const kinds = [
    ['Necessary', 'Needed for the website to work, such as remembering this choice. Always on.', true, null, true],
    ['Maps & social media', 'Google Maps and Instagram posts shown on our pages. These services set their own cookies.', media, setMedia],
    ['Visit statistics', 'Counting visits so we can improve the website. Not in use yet; this saves your choice for later.', analytics, setAnalytics],
  ];

  return (
    <>
      {!panel && (
        <div role="region" aria-label="Cookie notice" className="fixed inset-x-0 bottom-0 z-[60] border-t border-[#111]/10 bg-white shadow-[0_-12px_40px_-12px_rgba(0,0,0,.25)]">
          <div className="mx-auto flex max-w-[1760px] flex-col gap-3 px-5 py-3 md:flex-row md:items-center md:justify-between md:gap-8 md:px-8 md:py-5">
            <div className="min-w-0">
              <p className="text-[15px] font-semibold text-[#111] md:text-[20px]">We value your privacy</p>
              <p className="mt-0.5 text-[12.5px] leading-snug text-[#444] md:mt-1 md:text-[13px] md:leading-relaxed">
                {/* Phones get the short version so the notice stays small. */}
                <span className="md:hidden">We use cookies to run this site and show maps and social media posts. </span>
                <span className="hidden md:inline">We use cookies and similar technologies to run this site, remember your preferences, and show maps and social media posts.
                You can accept all, or reject everything that isn&apos;t required to make the site work. </span><Link href="/cookie-policy" className="font-medium text-[#111] underline underline-offset-2">Cookie Policy</Link>
              </p>
            </div>
            <div className="grid shrink-0 grid-cols-3 gap-2 max-sm:[&>button]:h-10 max-sm:[&>button]:px-2 max-sm:[&>button]:text-[13px] sm:flex sm:flex-wrap md:flex-nowrap">
              <button type="button" onClick={() => choose({ media: false, analytics: false })} className={`${btn} border border-[#111]/20 bg-white text-[#111] hover:border-[#111]/45`}><span className="sm:hidden">Reject</span><span className="hidden sm:inline">Reject non-essential</span></button>
              <button type="button" onClick={() => { const c = readConsent(); setMedia(Boolean(c?.media)); setAnalytics(Boolean(c?.analytics)); setPanel(true); }} className={`${btn} border border-[#111]/20 bg-white text-[#111] hover:border-[#111]/45`}>Customize</button>
              <button type="button" onClick={() => choose({ media: true, analytics: true })} className={`${btn} bg-[#111] text-white hover:bg-black`}>Accept all</button>
            </div>
          </div>
        </div>
      )}

      {panel && (
        <div className="fixed inset-0 z-[110] flex items-end justify-center bg-black/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-4" onClick={() => setPanel(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="ck-title" className="max-h-[92vh] w-full max-w-[520px] overflow-y-auto rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <h2 id="ck-title" className="text-[20px] font-semibold text-[#111]">Cookie settings</h2>
              <button type="button" onClick={() => setPanel(false)} aria-label="Close" className="-mr-2 -mt-1 flex h-9 w-9 items-center justify-center rounded-full text-[#555] hover:bg-[#f2f2f2]">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-[#555]">Choose which cookies we may use. You can change this at any time from &quot;Cookie settings&quot; at the bottom of every page.</p>
            <ul className="mt-5 divide-y divide-[#111]/10 rounded-xl border border-[#111]/10">
              {kinds.map(([name, text, on, set, locked]) => (
                <li key={name} className="flex items-start justify-between gap-4 p-4">
                  <span>
                    <span className="block text-[14px] font-semibold text-[#111]">{name}</span>
                    <span className="mt-0.5 block text-[12.5px] leading-relaxed text-[#666]">{text}</span>
                  </span>
                  <Toggle on={on} onChange={set} disabled={locked} label={name} />
                </li>
              ))}
            </ul>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => choose({ media: false, analytics: false })} className={`${btn} border border-[#111]/20 bg-white text-[#111] hover:border-[#111]/45`}>Reject all</button>
              <button type="button" onClick={() => choose({ media, analytics })} className={`${btn} bg-[#111] text-white hover:bg-black`}>Save my choices</button>
            </div>
            <button type="button" onClick={() => choose({ media: true, analytics: true })} className="mt-2 w-full py-2 text-[13px] font-medium text-[#111] underline underline-offset-2">Accept all</button>
          </div>
        </div>
      )}
    </>
  );
}
