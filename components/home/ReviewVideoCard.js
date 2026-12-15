'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import ConsentEmbed from '../ConsentEmbed';

const reelId = (url) => String(url || '').match(/instagram\.com\/(?:[^/]+\/)?(?:reel|reels|p|tv)\/([A-Za-z0-9_-]+)/)?.[1];

const Star = () => (
  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z" /></svg>
);

// Full-screen player: the uploaded video, or the Instagram reel, in a portrait frame.
// Rendered into <body>: inside the card (which lifts on hover) it would be trapped
// in the card and jump every time the mouse moved on or off it.
function Player({ v, onClose }) {
  const box = useRef(null);
  const id = !v.video && reelId(v.instagram);
  useEffect(() => {
    const key = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    box.current?.focus();
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = prev; };
  }, [onClose]);
  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={onClose} role="dialog" aria-modal="true" aria-label={`Review video: ${v.name}`}>
      <div ref={box} tabIndex={-1} className="relative h-[min(86vh,820px)] aspect-[9/16] max-w-full overflow-hidden rounded-2xl bg-black shadow-2xl outline-none" onClick={(e) => e.stopPropagation()}>
        {v.video ? (
          <video src={v.video} poster={v.poster || undefined} controls autoPlay playsInline className="h-full w-full object-contain" />
        ) : id ? (
          <ConsentEmbed kind="instagram" src={`https://www.instagram.com/reel/${id}/embed/`} title={`Review from ${v.name} on Instagram`} className="h-full w-full bg-white" iframeProps={{ allow: 'autoplay; encrypted-media; picture-in-picture', allowFullScreen: true }} />
        ) : null}
      </div>
      <button type="button" onClick={onClose} className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30" aria-label="Close video">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>
    </div>,
    document.body,
  );
}

// One client review card: picture with a play button, headline, optional real quote and
// stars, then the client's name. Clicking the picture opens the player.
export default function ReviewVideoCard({ v }) {
  const [open, setOpen] = useState(false);
  const stars = Number(v.stars) || 0;
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#111]/[0.06] bg-white shadow-[0_12px_30px_-16px_rgba(17,17,17,.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-18px_rgba(17,17,17,.35)]">
      <button type="button" onClick={() => setOpen(true)} className="group relative block aspect-video w-full overflow-hidden bg-[#1c1c1c]" aria-label={`Play review video: ${v.name}`}>
        {v.poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={v.poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        ) : v.video ? (
          <video src={`${v.video}#t=0.5`} preload="metadata" muted playsInline className="absolute inset-0 h-full w-full object-cover" aria-hidden />
        ) : (
          <span className="absolute inset-0 bg-gradient-to-br from-[#833ab4] via-[#e1306c] to-[#f77737]" aria-hidden />
        )}
        <span className="absolute inset-0 bg-black/10 transition group-hover:bg-black/20" aria-hidden />
        <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand shadow-xl transition group-hover:scale-110" aria-hidden>
          <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
        </span>
        {!v.video && v.instagram && (
          <span className="absolute bottom-2.5 right-2.5 rounded-md bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white">Instagram</span>
        )}
      </button>
      <div className="flex flex-1 flex-col p-5">
        {v.title && <h3 className="text-[16px] font-semibold leading-snug text-[#111]">{v.title}</h3>}
        {v.caption && <p className="mt-1 text-[13px] text-muted">{v.caption}</p>}
        {stars > 0 && (
          <p className="mt-3 flex gap-0.5 text-[#f5b301]" aria-label={`${stars} out of 5 stars`}>{Array.from({ length: stars }, (_, i) => <Star key={i} />)}</p>
        )}
        {v.quote && <blockquote className="mt-3 text-[14px] leading-relaxed text-[#444]">“{v.quote}”</blockquote>}
        <div className="mt-auto flex items-center gap-3 pt-5">
          <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#eee]">
            {(v.avatar || v.poster) && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={v.avatar || v.poster} alt="" loading="lazy" className="h-full w-full object-cover" />
            )}
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[14px] font-semibold text-[#111]">{v.name}</span>
            <span className="mt-0.5 block truncate text-[12px] text-muted">{[v.role, v.agent && `with ${v.agent}`].filter(Boolean).join(' · ')}</span>
          </span>
        </div>
      </div>
      {open && <Player v={v} onClose={() => setOpen(false)} />}
    </article>
  );
}
