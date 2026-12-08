import { notFound } from 'next/navigation';
import PageBanner from '@/components/PageBanner';
import SideForm from '@/components/SideForm';
import { posts, getPost } from '@/lib/blog';

export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
export const dynamicParams = false;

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
    description: p.description || excerpt(p.html),
    alternates: { canonical: `/blog/${p.slug}` },
  };
}

export default async function Post({ params }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  return (
    <>
      <PageBanner title={p.title} />
      <div className="wrap grid gap-6 py-[50px] lg:grid-cols-[1fr_431px]">
        {/* Content is our own text, cleaned when copied (see lib/blog.js). */}
        <article className="rich lg:max-w-[885px]" dangerouslySetInnerHTML={{ __html: p.html }} />
        <aside className="h-fit lg:sticky lg:top-[150px]">
          <SideForm form={`Guide enquiry: ${p.title}`} />
        </aside>
      </div>
    </>
  );
}
