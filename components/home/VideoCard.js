'use client';
import { useState } from 'react';

// A YouTube video that shows only its thumbnail and a play button until it's
// clicked, then swaps in the player (youtube-nocookie, autoplay). Keeps the
// home page fast: no YouTube scripts load until someone actually presses play.
export default function VideoCard({ id, title, big = false }) {
  const [on, setOn] = useState(false);
  return (
    <figure className="group">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
        {on ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setOn(true)} className="absolute inset-0 h-full w-full" aria-label={`Play video: ${title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${id}/${big ? 'maxresdefault' : 'hqdefault'}.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              onError={(e) => { if (big && !e.currentTarget.dataset.fb) { e.currentTarget.dataset.fb = '1'; e.currentTarget.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; } }} />
            <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" aria-hidden />
            <span className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-xl transition group-hover:scale-110 ${big ? 'h-20 w-20' : 'h-12 w-12'}`} aria-hidden>
              <svg viewBox="0 0 24 24" className={big ? 'ml-1 h-8 w-8' : 'ml-0.5 h-5 w-5'} fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            </span>
          </button>
        )}
      </div>
      <figcaption className={`mt-3 font-modern leading-snug text-white ${big ? 'text-[clamp(1.1rem,1.6vw,1.4rem)]' : 'text-[15px]'}`}>{title}</figcaption>
    </figure>
  );
}
