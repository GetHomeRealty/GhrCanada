'use client';
import { openCookieSettings } from './consent';

// Shown under the Cookie Policy text: lets visitors change their cookie choice again.
export default function CookieSettingsNote() {
  return (
    <p className="mt-6 rounded-xl border border-brand/20 bg-[#fff5f5] px-4 py-3">
      You can change or withdraw your cookie choice at any time with the{' '}
      <button type="button" onClick={openCookieSettings} className="font-semibold text-brand underline-offset-2 hover:underline">
        Cookie Settings
      </button>{' '}
      link at the bottom of every page.
    </p>
  );
}
