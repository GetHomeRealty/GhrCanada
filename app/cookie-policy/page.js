import { applySeo } from '@/lib/seo';
import { getPage } from '@/lib/content';
import CookieSettingsNote from '@/components/CookieSettingsNote';

export const generateMetadata = () => applySeo('/cookie-policy', {
  title: 'Cookie Policy',
  description: 'How Get Home Realty uses cookies and similar technologies on gethomerealty.ca.',
  alternates: { canonical: '/cookie-policy' },
});

// Text is edited in the admin (Pages). Plain layout, no title banner, like the old site.
// The first heading is the page's main heading (h1); it keeps the h2 look.
export default function LegalPage() {
  const html = (getPage('cookie-policy')?.html || '').replace(/^<h2>(.*?)<\/h2>/, '<h1>$1</h1>');
  return (
    <div className="px-3 pb-[50px] pt-6 text-[15px] leading-6">
      <article className="rich rich-legal" dangerouslySetInnerHTML={{ __html: html }} />
      <CookieSettingsNote />
    </div>
  );
}
