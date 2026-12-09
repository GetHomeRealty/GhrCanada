import PageBanner from '@/components/PageBanner';
import NumbersSpeak from '@/components/NumbersSpeak';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('about', {
  title: { absolute: 'Get Home Realty | Your Trusted Realtor in GTA' },
  description: 'Unlock your real estate dreams with Get Home Realty, your trusted guide in buying or selling. Expertise meets personal attention for a seamless experience.',
  alternates: { canonical: '/about' },
});

// Same text as the current About page.
const sections = [
  [null, 'Welcome to Get Home Realty Brokerage, a distinguished leader in the Canadian real estate landscape. Founded in 2021 by three esteemed real estate professionals, each boasting 15 years of invaluable industry experience, Get Home Realty is the epitome of excellence, integrity, and unwavering commitment to client satisfaction.'],
  ['Our Legacy:', 'With a proud history of fulfilling the dreams of over 1000 families, Get Home Realty Brokerage stands as a testament to our dedication to turning homeownership aspirations into tangible realities. Our team of top realtors has mastered the art of sales in the real estate industry, guiding countless clients through the journey of finding their dream homes.'],
  ['Our Vision:', 'At Get Home Realty, we are guided by our brokerage tagline, "The Tradition of Trust." Our vision is to continue this tradition by establishing ourselves as the most trusted name in the industry, where clients can rely on our expertise, integrity, and personalized service to achieve their real estate goals.'],
  ['Our Commitment:', "As a client-centric brokerage, our commitment is simple: to prioritize the needs and aspirations of our clients above all else. Whether you're buying, selling, or investing in real estate, our team is dedicated to providing you with the highest level of service, transparency, and support throughout your journey."],
  ['Empowering Realtors:', "At Get Home Realty Brokerage, we understand that our success is built on the collective efforts of our team. That's why we take pride in fostering a culture of excellence, collaboration, and continuous growth. With over 30 agents spread across the Greater Toronto Area (GTA), we empower our realtors to aim high and achieve their top goals in the real estate industry."],
];

export default function About() {
  return (
    <>
      <PageBanner kicker="About us" title="Who we are" image="/images/tile-neighbourhood-alerts.webp" position="50% 55%" />
      <div className="wrap py-[50px]">
        <div className="mx-auto max-w-[885px] text-base leading-6 text-[#212529]">
          {sections.map(([h, t]) => (
            <div key={t.slice(0, 20)}>
              {h && <p className="mb-4 font-bold">{h}</p>}
              <p className="mb-4">{t}</p>
            </div>
          ))}
        </div>
        <div className="mt-9">
          <NumbersSpeak />
        </div>
      </div>
    </>
  );
}
