import Landing from '@/components/Landing';
import LandingForm from '@/components/LandingForm';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('foreclosure', {
  title: { absolute: 'Foreclosure Homes in Mississauga | Expert Real Estate Services Get Home Realty' },
  description: 'Find foreclosure homes and investment opportunities in Mississauga with Get Home Realty. Our expert real estate services help you navigate the foreclosure market.',
  alternates: { canonical: '/foreclosure' },
});

// Same full-screen "Just Listed" alert screen as the current site.
export default function JustListed() {
  return (
    <Landing
      image="landing-just-listed"
      kicker="Get Instant Email Alerts for Foreclosed Home Listings"
      title="JUST"
      accent="LISTED"
      width="max-w-[700px]"
      top="pt-[60px] md:pt-[150px]"
      titleClass="text-[52px] md:text-[clamp(4rem,5.6vw,100px)]"
    >
      <div className="mt-8 rounded-[10px] bg-white/90 p-5">
        <h2 className="mb-5 text-[17px] md:text-[20px]">Access to new listings emailed directly to you</h2>
        <LandingForm variant="just-listed" form="Just listed alerts" />
      </div>
    </Landing>
  );
}
