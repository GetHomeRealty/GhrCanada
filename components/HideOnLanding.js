'use client';
import { usePathname } from 'next/navigation';
import { LANDING_PATHS } from '@/lib/landing';

// Wraps the header, footer and chat button so the full-screen pages show without them.
export default function HideOnLanding({ children }) {
  return LANDING_PATHS.includes(usePathname()) ? null : children;
}
