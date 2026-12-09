import PageBanner from '@/components/PageBanner';
import Pager, { pageOf, pagedMeta } from '@/components/Pager';
import ReviewText from '@/components/ReviewText';
import ReviewForm from '@/components/ReviewForm';
import Bg from '@/components/Bg';
import { getTestimonials, getTeam } from '@/lib/content';
import { media } from '@/lib/media';
import { keywordsFor } from '@/lib/seo';

export async function generateMetadata({ searchParams }) {
  return pagedMeta(await searchParams, {
    title: 'Testimonials | Get Home Realty',
    description: 'Read what buyers, sellers, landlords and tenants say about working with Get Home Realty agents.',
    path: '/testimonials',
    keywords: keywordsFor('testimonials'),
  });
}

const PER = 10;

export default async function Testimonials({ searchParams }) {
  const testimonials = getTestimonials();
  const { page, pages, start } = pageOf(await searchParams, testimonials.length, PER);
  const photo = media('reviews-house');
  return (
    <>
      <PageBanner kicker="Reviews" title="What our clients say" image="/images/tile-new-listing-alerts.webp" position="50% 40%" />
      <div className="wrap pb-[50px] pt-10">
        <ul className="space-y-[60px]">
          {testimonials.slice(start, start + PER).map((t) => (
            <li key={t.name + t.text.slice(0, 30)} className="grid items-center gap-6 md:grid-cols-2">
              <div className="py-[25px] pl-6 pr-[15px] md:pl-[45px]">
                <ReviewText text={t.text} />
                <p className="mt-[18px] font-head text-base font-semibold text-[#34516f]">{t.name}</p>
              </div>
              <div className="relative aspect-[658/373] overflow-hidden">
                {/* Reviews with their own photo on the current site keep it (public/images/reviews). */}
                <Bg src={t.cover || photo} fallback="from-[#7d8a99] to-[#2c3440]" />
              </div>
            </li>
          ))}
        </ul>
        <Pager page={page} pages={pages} base="/testimonials" />

        {/* Closed by default; links to #submit open it. New reviews wait for approval in the admin. */}
        <ReviewForm agents={getTeam().map((m) => m.name)} />
      </div>
    </>
  );
}
