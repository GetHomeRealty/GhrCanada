'use client';
import { useState } from 'react';
import { useConsent, saveConsent, readConsent } from './consent';

const icons = {
  map: 'M9 20l-5.5-2.2V3.8L9 6m0 14 6-2.2M9 20V6m6 11.8 5.5 2.2V6L15 3.8m0 14V3.8M9 6l6-2.2',
  instagram: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM16 11.4a4 4 0 1 1-7.9 1.2 4 4 0 0 1 7.9-1.2zM17.5 6.5h.01',
};

// An embedded Google map or Instagram post that only loads once the visitor allows
// "Maps & social media" cookies, or presses "Show" for this one.
export default function ConsentEmbed({ kind = 'map', src, title, className = '', iframeProps = {} }) {
  const consent = useConsent();
  const [once, setOnce] = useState(false);
  const what = kind === 'map' ? { name: 'Google Maps', show: 'Show map' } : { name: 'Instagram', show: 'Show video' };

  if (consent?.media || once) {
    return <iframe src={src} title={title} className={className} loading="lazy" referrerPolicy="no-referrer-when-downgrade" {...iframeProps} />;
  }
  // Still loading the visitor's choice: keep the space without flashing the notice.
  if (consent === undefined) return <div className={`${className} bg-[#eef0f4]`} aria-hidden />;

  return (
    <div className={`${className} relative flex items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#eef1f7,#f7efee)] p-6 text-center`}>
      <div className="max-w-[340px]">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand shadow-sm">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={icons[kind]} /></svg>
        </span>
        <p className="mt-3 text-[15px] font-semibold text-[#111]">{title}</p>
        <p className="mt-1 text-[13px] leading-relaxed text-[#555]">This comes from {what.name}, which may set its own cookies.</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <button type="button" onClick={() => setOnce(true)} className="rounded-full bg-[#111] px-5 py-2 text-[13px] font-semibold text-white transition hover:bg-black">{what.show}</button>
          <button type="button" onClick={() => saveConsent({ ...(readConsent() || {}), media: true })} className="rounded-full border border-[#111]/20 bg-white px-4 py-2 text-[13px] font-medium text-[#111] transition hover:border-[#111]/40">Always allow</button>
        </div>
      </div>
    </div>
  );
}
