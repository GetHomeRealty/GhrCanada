import AlertLanding from '@/components/AlertLanding';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('alerts', {
  title: 'New Listings Alert | Latest Listed Properties in Your Area',
  description: 'Sign up for New Listing Alerts with Get Home Realty. Receive timely notifications about the latest properties for sale in your preferred location.',
  alternates: { canonical: '/new-listing-alert' },
});

// Same full-screen alert screen as the current site.
export default function Alert() {
  return (
    <AlertLanding
      kind="new-listing"
      heading={<>Get Instant <strong className="font-bold">Free</strong> Updates !</>}
      text="Type your preferred location below to get instant update."
      form="New listing alert"
    />
  );
}
