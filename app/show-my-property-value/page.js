import PageBanner from '@/components/PageBanner';
import HomeValueForm from '@/components/HomeValueForm';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('valuation', {
  title: 'Looking to sell your home? | Get An Instant Home Valuation',
  description: 'Are you looking to sell your home? Well, you are in the right place. Enter your details, We will contact you asap',
  alternates: { canonical: '/show-my-property-value' },
});

export default function HomeValue() {
  return (
    <>
      <PageBanner kicker="Sell" title="Free home evaluation" image="/images/hero-house.webp" position="50% 72%" />
      <div className="mx-auto w-full max-w-[1400px] px-5 py-14 md:px-10 md:py-16">
        <HomeValueForm />
      </div>
    </>
  );
}
