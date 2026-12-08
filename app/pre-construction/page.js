import FindProperty, { CardGrid } from '@/components/FindProperty';
import Pager, { pageOf, pagedMeta } from '@/components/Pager';
import { PreconCard } from '@/components/Cards';
import { getPrecon } from '@/lib/content';
import { media } from '@/lib/media';

export async function generateMetadata({ searchParams }) {
  return pagedMeta(await searchParams, {
    title: 'Find The Best Pre-construction Properties in Mississauga | Get Home Realty',
    description: 'Explore the latest pre-construction property listings in Mississauga, Find your dream home or investment opportunity with detailed information and expert guidance.',
    path: '/pre-construction',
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
      <FindProperty action="/pre-construction" name="q" value={q} placeholder="Type your Address | City" advanced={false} />
      <div className="px-3 pb-[50px]">
        <h2 className="mb-[25px] mt-[25px] text-[24px] font-medium leading-[35px] text-black md:text-[29px]">Pre-Construction Listings</h2>
        {list.length ? (
          <CardGrid>{list.slice(start, start + PER).map((p) => <PreconCard key={p.slug} p={p} img={media(`precon-${p.code}`)} />)}</CardGrid>
        ) : (
          <p className="bg-soft p-8 text-center">No projects match “{q}”. Try a city name, for example Caledon or Hamilton.</p>
        )}
        <Pager page={page} pages={pages} base="/pre-construction" params={sp} />
      </div>
    </>
  );
}
