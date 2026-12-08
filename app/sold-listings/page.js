import Link from 'next/link';
import SimpleLeadPage from '@/components/SimpleLeadPage';

export const metadata = {
  title: 'Sold Listings',
  description: 'See recently sold homes and prices in your area. Register for free access to sold data.',
  alternates: { canonical: '/sold-listings' },
};

export default function Sold() {
  return (
    <SimpleLeadPage title="Sold Listings" subtitle="Recently sold homes and prices." form="Sold data request" fields={['name', 'email', 'phone', 'city']} submitLabel="Send me sold prices">
      <h2>Sold prices near you</h2>
      <p>Board rules only allow sold prices to be shown to registered users. <Link href="/registration">Register for free</Link>, or tell us the area you are interested in and an agent will send you recent sales.</p>
    </SimpleLeadPage>
  );
}
