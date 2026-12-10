import Link from 'next/link';
import PageBanner from '@/components/PageBanner';
import ReviewVideoCard from '@/components/home/ReviewVideoCard';
import { getReviewVideos, getSite } from '@/lib/content';
import { withKeywords } from '@/lib/seo';

// Same address as the old "Featured videos" page (kept for its Google ranking), now
// showing client review videos from admin > Client review videos.
export const generateMetadata = withKeywords('videos', {
  title: 'Client Review Videos',
  description: 'Watch real Get Home Realty clients share the day they got their keys or sold their home in Mississauga and across the GTA.',
  alternates: { canonical: '/featured-videos' },
});

export default function ClientVideos() {
  const videos = getReviewVideos();
  const site = getSite();
  return (
    <>
      <PageBanner kicker="Client stories" title="Client review videos" image="/images/landing-exclusive.webp" position="50% 40%" />
      <section className="bg-[#f7f3ee]">
        <div className="wrap pb-16 pt-10 md:pt-14">
          <p className="mx-auto max-w-[640px] text-center text-[16px] leading-relaxed text-[#5b5f6a]">
            Real families sharing the moment they got their keys or sold their home with Get Home Realty.
          </p>
          {videos.length ? (
            <div className="mt-10 grid gap-[35px] sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((v, i) => <ReviewVideoCard key={i} v={v} />)}
            </div>
          ) : (
            <p className="mt-10 text-center text-[15px] text-[#5b5f6a]">Client videos are coming soon.</p>
          )}
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn-red h-12 rounded-full px-7 text-[15px] font-medium">Book a free consultation</Link>
            <Link href="/testimonials" className="inline-flex h-12 items-center rounded-full border border-[#111]/15 bg-white px-7 text-[15px] font-medium text-[#111] transition hover:border-brand hover:text-brand">Read client reviews</Link>
            {site.social.instagram && (
              <a href={site.social.instagram} target="_blank" rel="noopener" className="inline-flex h-12 items-center rounded-full border border-[#111]/15 bg-white px-7 text-[15px] font-medium text-[#111] transition hover:border-brand hover:text-brand">More on Instagram</a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
