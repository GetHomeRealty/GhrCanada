import Link from 'next/link';
import SimpleLeadPage from '@/components/SimpleLeadPage';
import { withKeywords } from '@/lib/seo';

// Same address, title and description as the current site's sign-up page.
export const generateMetadata = withKeywords('sold', {
  title: 'Register to See Sold Prices',
  description: 'Register free with Get Home Realty to see sold prices and recent home sales in Mississauga and across the GTA, and get new listings sent to you.',
  alternates: { canonical: '/registration' },
});

// Sign-up without a password for now: the details go to the CRM as a lead.
// Online sign-in (needed to show sold prices on the site) comes with the PropTx feed.
export default function Registration() {
  return (
    <SimpleLeadPage title="Registration" form="Registration" fields={['name', 'email', 'phone', 'city']} boxTitle="Register for free" submitLabel="Register">
      <h2>Register for free</h2>
      <p>Board rules only allow sold prices and some listing details to be shown to registered users. Register with Get Home Realty and you get:</p>
      <ul>
        <li>Recent sold prices for the area you are interested in</li>
        <li>New listings that match what you are looking for</li>
        <li>A local agent to answer your questions, with no obligation</li>
      </ul>
      <p>Online sign-in to view sold data on this website is coming soon. Until then, an agent will send you this information by email.</p>
      <p>Already working with one of our agents? <Link href="/contact">Contact us</Link> and we will connect you.</p>
    </SimpleLeadPage>
  );
}
