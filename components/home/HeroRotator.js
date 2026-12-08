'use client';
import { useEffect, useState } from 'react';

// The line under the hero headline: shows one phrase at a time and swaps every 4 seconds.
// Only one phrase is ever on the page, so two can never overlap. All phrases sit in the
// same grid cell (the hidden ones invisible), so the box keeps the height of the longest
// and nothing below it jumps when a phrase wraps on a phone.
export default function HeroRotator({ lines, className = '' }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setI((n) => (n + 1) % lines.length), 4000);
    return () => clearInterval(t);
  }, [lines.length]);
  return (
    <div className={`grid ${className}`} aria-live="off">
      {lines.map((l, n) => (
        <p
          key={l}
          aria-hidden={n !== i}
          className={`[grid-area:1/1] transition-[opacity,transform] duration-500 ease-out ${n === i ? 'translate-y-0 opacity-100 delay-300' : 'pointer-events-none -translate-y-2 opacity-0'}`}
        >
          {l}
        </p>
      ))}
    </div>
  );
}
