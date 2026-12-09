import AlertLanding from '@/components/AlertLanding';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('alerts', {
  title: 'Neighbourhood Alert | Get instant updates when your neighbours are selling',
  description: 'Get instant updates when your neighbours are selling! Sign up for Neighbourhood Alerts with Get Home Realty and stay in the know about real estate opportunities.',
  alternates: { canonical: '/neighbourhood-alert' },
});

// Same full-screen alert screen as the current site.
export default function Alert() {
  return (
    <AlertLanding
      kind="neighbourhood"
      heading="Get instant updates when your neighbours are selling!"
      text="Type your preferred location below to find out who's selling around."
      form="Neighbourhood alert"
    />
  );
}
