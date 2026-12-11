import PageBanner from '@/components/PageBanner';
import HomeValueForm from '@/components/HomeValueForm';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('valuation', {
  title: 'What Is My Home Worth? Free Home Valuation',
  description: 'Thinking of selling? Get a free home valuation from a local Get Home Realty agent. Enter your details and we will get back to you quickly.',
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
