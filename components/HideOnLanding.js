'use client';
import { usePathname } from 'next/navigation';

// Wraps the header, footer and chat button so the admin shows without them.
// (The lead-capture landing pages in lib/landing.js used to hide them too; they now
// keep the normal site header and footer so visitors can find their way around.)
export default function HideOnLanding({ children }) {
  const path = usePathname();
  return path === '/admin' || path.startsWith('/admin/') ? null : children;
}
