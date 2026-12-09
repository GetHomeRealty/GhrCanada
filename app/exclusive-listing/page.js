import Landing from '@/components/Landing';
import LandingForm from '@/components/LandingForm';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('exclusive', {
  title: { absolute: 'Find Your Dream Home in Our Exclusive Real Estate Listings | Get Home Realty' },
  description: 'Discover unique properties in our real estate listings. Find homes tailored to your taste and lifestyle. Let us help you find your dream home.',
  alternates: { canonical: '/exclusive-listing' },
});

// Same full-screen "Get Exclusive Listing" request screen as the current site.
export default function ExclusiveListing() {
  return (
    <Landing
      image="landing-exclusive"
      title="Get"
      accent="Exclusive Listing"
      width="max-w-[1055px]"
      top="pt-[70px]"
      titleClass="text-[34px] md:text-[clamp(2.75rem,3.6vw,100px)]"
      intro="Unlock a world of exclusive listings by simply filling out the form, granting you privileged access to a curated selection of properties tailored to your preferences."
    >
      <div className="mt-4 rounded-[10px] bg-white/90 p-5">
        <h2 className="mb-[15px] text-left text-[17px] font-semibold">Contact Information</h2>
        <LandingForm variant="exclusive" form="Exclusive listing request" />
      </div>
    </Landing>
  );
}
