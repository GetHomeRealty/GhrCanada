'use client';
import { useEffect } from 'react';

// After the intro has played, hide it for the rest of the visit (also when
// coming back to the homepage from another page without a full reload).
export default function IntroDone() {
  useEffect(() => {
    const t = setTimeout(() => document.documentElement.classList.add('intro-seen'), 1800);
    return () => clearTimeout(t);
  }, []);
  return null;
}
