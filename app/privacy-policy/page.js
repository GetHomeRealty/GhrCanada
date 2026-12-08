import data from '@/lib/data/privacy-policy.json';

export const metadata = {
  title: { absolute: 'Privacy Policy' },
  description: 'How Get Home Realty collects, uses and protects your personal information.',
  alternates: { canonical: '/privacy-policy' },
};

// Same text and plain layout as the current Privacy Policy page (no title banner).
// The first heading is the page's main heading (h1); it keeps the h2 look.
const html = data.html.replace(/^<h2>(.*?)<\/h2>/, '<h1>$1</h1>');

export default function Privacy() {
  return <article className="rich rich-legal px-3 pb-[50px] pt-6 text-[15px] leading-6" dangerouslySetInnerHTML={{ __html: html }} />;
}
