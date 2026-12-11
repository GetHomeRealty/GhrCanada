import { applySeo } from '@/lib/seo';
import { getPage } from '@/lib/content';

export const generateMetadata = () => applySeo('/terms-and-conditions', {
  title: 'Terms And Conditions',
  description: 'The terms and conditions for using the Get Home Realty website, including listing information, calculators and contact forms.',
  alternates: { canonical: '/terms-and-conditions' },
});

// Text is edited in the admin (Pages). Plain layout, no title banner, like the old site.
// The first heading is the page's main heading (h1); it keeps the h2 look.
export default function LegalPage() {
  const html = (getPage('terms-and-conditions')?.html || '').replace(/^<h2>(.*?)<\/h2>/, '<h1>$1</h1>');
  return <article className="rich rich-legal px-3 pb-[50px] pt-6 text-[15px] leading-6" dangerouslySetInnerHTML={{ __html: html }} />;
}
