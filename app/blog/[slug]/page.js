import { notFound } from 'next/navigation';
import PageBanner from '@/components/PageBanner';
import SideForm from '@/components/SideForm';
import { getPosts, getPost } from '@/lib/blog';
import { keywordsFor, JsonLd, breadcrumbLd, clipText } from '@/lib/seo';
import { siteDefaults } from '@/lib/site';

export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));
export const dynamicParams = true; // posts added in the admin render on first visit

// Posts without a written description use the start of their own first paragraph.
function excerpt(html) {
  const first = (html.match(/<p[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '';
  const text = first.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  if (!text) return undefined;
  return text.length <= 158 ? text : `${text.slice(0, text.lastIndexOf(' ', 155))}…`;
}

export async function generateMetadata({ params }) {
  const p = getPost((await params).slug);
  if (!p) return {};
  return {
    title: { absolute: p.metaTitle || p.title },
    description: clipText(p.description || excerpt(p.html)),
    keywords: keywordsFor('news', [p.keywords, p.title].filter(Boolean).join(',')),
    alternates: { canonical: `/blog/${p.slug}` },
    // Only set when the post has its own picture; otherwise the site-wide share picture is used.
    ...(p.image ? { openGraph: { type: 'article', images: [{ url: p.image, alt: p.title }] } } : {}),
  };
}

export default async function Post({ params }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const url = siteDefaults.url;
  return (
    <>
      <JsonLd data={[
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: p.title,
          description: p.description || excerpt(p.html),
          url: `${url}/blog/${p.slug}`,
          mainEntityOfPage: `${url}/blog/${p.slug}`,
          inLanguage: 'en-CA',
          ...(p.image ? { image: `${url}${p.image}` } : {}),
          ...(p._updated ? { dateModified: `${p._updated.replace(' ', 'T')}Z` } : {}),
          ...(p.keywords ? { keywords: p.keywords } : {}),
          author: { '@id': `${url}/#organization` },
          publisher: { '@id': `${url}/#organization` },
        },
        breadcrumbLd(url, [['Real Estate News', '/real-estate-news'], [p.title, `/blog/${p.slug}`]]),
      ]} />
      <PageBanner kicker="Guide" title={p.title} image="/images/landing-market-report.webp" />
      <div className="mx-auto grid w-full max-w-[1400px] gap-10 px-5 py-14 md:px-10 md:py-16 lg:grid-cols-[1fr_400px]">
        {/* Content is our own text, cleaned when copied (see lib/blog.js). */}
        <article className="rich lg:max-w-[885px]" dangerouslySetInnerHTML={{ __html: p.html }} />
        <aside className="h-fit lg:sticky lg:top-[150px]">
          <SideForm form={`Guide enquiry: ${p.title}`} />
        </aside>
      </div>
    </>
  );
}
