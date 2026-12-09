import Link from 'next/link';
import SimpleLeadPage from '@/components/SimpleLeadPage';
import { getPosts } from '@/lib/blog';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('news', {
  title: { absolute: 'Latest Real Estate News & Updates in Ontario | Get Home Realty' },
  description: 'Stay up-to-date with the latest real estate news and updates in Ontario with Get Home Realty. Explore insightful articles, market trends, and expert advice.',
  alternates: { canonical: '/real-estate-news' },
});

export default function News() {
  const posts = getPosts();
  return (
    <SimpleLeadPage title="Real Estate News" form="Real estate news subscription" fields={['name', 'email', 'city']} submitLabel="Subscribe" boxTitle="Get Updates by Email">
      <h2>Guides and articles</h2>
      <ul>
        {posts.map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title}</Link></li>)}
      </ul>
    </SimpleLeadPage>
  );
}
