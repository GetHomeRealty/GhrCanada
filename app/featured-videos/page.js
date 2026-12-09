import PageBanner from '@/components/PageBanner';
import Pager, { pageOf } from '@/components/Pager';
import { getVideos } from '@/lib/content';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('videos', {
  title: 'Featured Videos',
  description: 'Real estate tips, market updates and home tours from the Get Home Realty YouTube channel.',
  alternates: { canonical: '/featured-videos' },
});

const PER = 10;

export default async function Videos({ searchParams }) {
  const videos = getVideos();
  const { page, pages, start } = pageOf(await searchParams, videos.length, PER);
  return (
    <>
      <PageBanner kicker="Watch" title="Featured videos" image="/images/landing-exclusive.webp" position="50% 40%" />
      <div className="wrap pb-[50px] pt-10">
        <div className="grid gap-x-6 gap-y-6 md:grid-cols-2">
          {videos.slice(start, start + PER).map((v) => (
            <iframe
              key={v.id}
              className="aspect-[658/299] w-full"
              src={`https://www.youtube-nocookie.com/embed/${v.id}`}
              title={v.title}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ))}
        </div>
        <Pager page={page} pages={pages} base="/featured-videos" />
      </div>
    </>
  );
}
