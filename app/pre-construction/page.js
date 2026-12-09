import FindProperty, { CardGrid, ListHead } from '@/components/FindProperty';
import Pager, { pageOf, pagedMeta } from '@/components/Pager';
import { PreconCard } from '@/components/Cards';
import { getPrecon } from '@/lib/content';
import { media } from '@/lib/media';
import { keywordsFor } from '@/lib/seo';

export async function generateMetadata({ searchParams }) {
  return pagedMeta(await searchParams, {
    title: 'Find The Best Pre-construction Properties in Mississauga | Get Home Realty',
    description: 'Explore the latest pre-construction property listings in Mississauga, Find your dream home or investment opportunity with detailed information and expert guidance.',
    path: '/pre-construction',
    keywords: keywordsFor('precon'),
  });
}

const PER = 20;

export default async function Precon({ searchParams }) {
  const sp = await searchParams;
  const q = (sp.q || '').trim();
  const words = q.toLowerCase().split(/[\s,|]+/).filter(Boolean);
  const list = getPrecon().filter((p) => words.every((w) => `${p.name} ${p.address} ${p.builder}`.toLowerCase().includes(w)));
  const { page, pages, start } = pageOf(sp, list.length, PER);
  return (
    <>
      <FindProperty action="/pre-construction" name="q" value={q} placeholder="Project, builder or city" advanced={false} kicker="Pre-construction" title="New homes and condos" image="/images/hero-house.webp" position="50% 70%" />
      <div className="mx-auto w-full max-w-[1400px] px-5 pb-16 md:px-10">
        <ListHead note={`${list.length} ${list.length === 1 ? 'project' : 'projects'}`}>Pre-construction projects</ListHead>
        {list.length ? (
          <CardGrid>{list.slice(start, start + PER).map((p) => <PreconCard key={p.slug} p={p} img={media(`precon-${p.code}`)} light />)}</CardGrid>
        ) : (
          <p className="rounded-2xl bg-[#f4f2ee] p-8 text-center">No projects match “{q}”. Try a city name, for example Caledon or Hamilton.</p>
        )}
        <Pager page={page} pages={pages} base="/pre-construction" params={sp} />
      </div>
    </>
  );
}
