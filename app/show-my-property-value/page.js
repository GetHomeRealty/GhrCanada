import PageBanner from '@/components/PageBanner';
import HomeValueForm from '@/components/HomeValueForm';

export const metadata = {
  title: { absolute: 'Looking to sell your home? | Get An Instant Home Valuation' },
  description: 'Are you looking to sell your home? Well, you are in the right place. Enter your details, We will contact you asap',
  alternates: { canonical: '/show-my-property-value' },
};

export default function HomeValue() {
  return (
    <>
      <PageBanner title="Free Home Evaluation" />
      <div className="wrap py-[50px]">
        <HomeValueForm />
      </div>
    </>
  );
}
