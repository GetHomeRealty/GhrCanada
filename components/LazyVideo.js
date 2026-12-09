'use client';
import { useEffect, useRef, useState } from 'react';

// Background video that only starts downloading when it is about to scroll into
// view (and not at all for visitors who prefer reduced motion). Phones get the
// smaller `small` file. Until then the poster image shows.
export default function LazyVideo({ src, small, poster, className = '' }) {
  const ref = useRef(null);
  const [url, setUrl] = useState(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setUrl(small && window.matchMedia('(max-width: 767px)').matches ? small : src);
      io.disconnect();
    }, { rootMargin: '400px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [src, small]);
  // Setting src after load does not always trigger autoplay: start it explicitly.
  useEffect(() => {
    if (url) ref.current?.play().catch(() => {});
  }, [url]);
  return <video ref={ref} className={className} src={url || undefined} poster={poster} autoPlay muted loop playsInline preload="none" aria-hidden />;
}
