import PageBanner from '@/components/PageBanner';
import Pager, { pageOf, pagedMeta } from '@/components/Pager';
import ReviewText from '@/components/ReviewText';
import QuickForm from '@/components/QuickForm';
import Bg from '@/components/Bg';
import { testimonials } from '@/lib/content';
import { media } from '@/lib/media';

export async function generateMetadata({ searchParams }) {
  return pagedMeta(await searchParams, {
    title: 'Testimonials',
    description: 'Read what buyers, sellers, landlords and tenants say about working with Get Home Realty agents.',
    path: '/testimonials',
  });
}

const PER = 10;

export default async function Testimonials({ searchParams }) {
  const { page, pages, start } = pageOf(await searchParams, testimonials.length, PER);
  const photo = media('reviews-house');
  return (
    <>
      <PageBanner title="Testimonials" />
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

        {/* Closed by default so the page is the same length as the current site. */}
        <details id="submit" className="group mx-auto mt-[30px] max-w-[885px] scroll-mt-40 text-center">
          <summary className="btn-red mx-auto inline-flex h-[47px] cursor-pointer list-none items-center px-8 text-[17px] font-medium group-open:hidden">Write a Review</summary>
          <section className="bg-[#f8f8f8] p-[30px] text-left">
          <h2 className="mb-[15px] text-xl font-semibold text-[#4b5a6a]">Submit Your Review</h2>
          <QuickForm
            form="Review submission"
            cols={2}
            fields={[
              { name: 'name', placeholder: 'Full name', required: true },
              { name: 'email', type: 'email', placeholder: 'Email', required: true },
              { name: 'agent', label: 'Agent', placeholder: 'Agent you worked with', span: 2 },
              { name: 'message', type: 'textarea', placeholder: 'Your review', span: 2, rows: 5, className: '!h-[140px]', required: true },
            ]}
            submitLabel="Submit"
            submitClass="btn-red h-[47px] w-[192px] text-[17px] font-medium"
          />
          </section>
        </details>
      </div>
    </>
  );
}
