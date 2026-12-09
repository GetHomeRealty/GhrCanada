import { CardGrid } from '@/components/FindProperty';
import Pager, { pageOf, pagedMeta } from '@/components/Pager';
import { PreconCard } from '@/components/Cards';
import { getPrecon } from '@/lib/content';
import { media } from '@/lib/media';
import { keywordsFor } from '@/lib/seo';

export async function generateMetadata({ searchParams }) {
  return pagedMeta(await searchParams, {
    title: 'Exclusive Featured Pre-construction Listings in Mississauga | Get Home Realty',
    description: 'Explore our exclusive featured pre-construction listings with Get Home Realty. Gain access to premier properties and projects curated by our experts.',
    path: '/featured-pre-construction',
    keywords: keywordsFor('precon'),
  });
}

const PER = 20;

export default async function FeaturedPrecon({ searchParams }) {
  const all = getPrecon();
  const { page, pages, start } = pageOf(await searchParams, all.length, PER);
  return (
    <div className="px-3 pb-[50px] pt-[25px]">
      <h1 className="mb-[50px] text-[24px] font-medium leading-[35px] text-black md:text-[29px]">Featured Pre-Construction Listings</h1>
      <CardGrid>{all.slice(start, start + PER).map((p) => <PreconCard key={p.slug} p={p} img={media(`precon-${p.code}`)} />)}</CardGrid>
      <Pager page={page} pages={pages} base="/featured-pre-construction" />
    </div>
  );
}
