import data from '@/lib/data/terms-and-conditions.json';

export const metadata = {
  title: { absolute: 'Terms And Conditions' },
  description: 'Terms and conditions for using the Get Home Realty website.',
  alternates: { canonical: '/terms-and-conditions' },
};

// Same text and plain layout as the current Terms page (no title banner).
// The first heading is the page's main heading (h1); it keeps the h2 look.
const html = data.html.replace(/^<h2>(.*?)<\/h2>/, '<h1>$1</h1>');

export default function Terms() {
  return <article className="rich rich-legal px-3 pb-[50px] pt-6 text-[15px] leading-6" dangerouslySetInnerHTML={{ __html: html }} />;
}
