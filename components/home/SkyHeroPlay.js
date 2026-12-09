'use client';
import { useLayoutEffect } from 'react';

// Starts the SkyHero animation once the page is ready, and replays it from the
// Replay button. Waits out the logo intro on a fresh visit (see IntroReveal).
function start(el, t0) {
  el.style.setProperty('--t0', t0);
  el.classList.remove('play');
  void el.offsetWidth; // restart every CSS animation inside
  el.classList.add('play');
}

export default function SkyHeroPlay({ target }) {
  useLayoutEffect(() => {
    const el = document.getElementById(target);
    if (!el) return;
    start(el, document.documentElement.classList.contains('intro-seen') ? '0s' : '1.2s');
  }, [target]);
  return null;
}

export function ReplayButton({ target, className = '', children }) {
  return (
    <button type="button" className={className} onClick={() => { const el = document.getElementById(target); if (el) start(el, '0s'); }}>
      {children}
    </button>
  );
}
