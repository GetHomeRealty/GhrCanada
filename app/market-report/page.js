import Landing from '@/components/Landing';
import LandingForm from '@/components/LandingForm';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('report', {
  title: { absolute: 'Ontario Real Estate Market Report | Insights & Trends | Get Home Realty' },
  description: 'Stay informed about the latest trends and insights in the Ontario real estate market with Get Home Realty. Our comprehensive market reports provide valuable data.',
  alternates: { canonical: '/market-report' },
});

// Same full-screen "Real Estate Guides" request screen as the current site.
export default function MarketReport() {
  return (
    <Landing
      image="landing-market-report"
      title="Real Estate"
      accent="Guides"
      titleClass="text-[34px] md:text-[clamp(2.5rem,3.2vw,60px)]"
      intro="To aid in your next real estate transaction, get our exclusive buyer's and seller's reports. Master the ins and outs of the real estate market and how to make smart investments with the help of insider knowledge. To have all of the reports sent to your inbox immediately, just fill out the form below and choose which ones you want. Do it right away!"
    >
      <div className="mt-5 rounded-[10px] border border-[#b2b2b2] bg-white/90 p-5">
        <h2 className="mb-2 text-left text-[17px] font-semibold">Contact Information</h2>
        <LandingForm variant="reports" form="Market report request" />
      </div>
    </Landing>
  );
}
