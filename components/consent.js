'use client';
import { useEffect, useState } from 'react';

// Visitor's cookie choice, kept in the "ghr_consent" cookie for about 6 months:
// { v: 1, media: bool, analytics: bool, at: time }.
//   media     = Google Maps and Instagram embeds (they set their own cookies)
//   analytics = visit statistics. Nothing uses it yet: any analytics added later
//               must only load when this is true.
const NAME = 'ghr_consent';
const DAYS = 180;

export function readConsent() {
  if (typeof document === 'undefined') return null;
  const m = document.cookie.match(new RegExp(`(?:^|; )${NAME}=([^;]*)`));
  if (!m) return null;
  try {
    const c = JSON.parse(decodeURIComponent(m[1]));
    return c?.v === 1 ? c : null;
  } catch {
    return null;
  }
}

export function saveConsent({ media = false, analytics = false }) {
  const c = { v: 1, media: Boolean(media), analytics: Boolean(analytics), at: Date.now() };
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${NAME}=${encodeURIComponent(JSON.stringify(c))}; Max-Age=${DAYS * 86400}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent('ghr-consent', { detail: c }));
  return c;
}

// Footer "Cookie settings" link: reopens the choices panel.
export const openCookieSettings = () => window.dispatchEvent(new Event('ghr-cookie-settings'));

// undefined while the page is still loading, null if the visitor hasn't chosen yet.
export function useConsent() {
  const [c, setC] = useState(undefined);
  useEffect(() => {
    setC(readConsent());
    const on = (e) => setC(e.detail);
    window.addEventListener('ghr-consent', on);
    return () => window.removeEventListener('ghr-consent', on);
  }, []);
  return c;
}
