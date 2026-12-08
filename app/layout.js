import HideOnLanding from '@/components/HideOnLanding';
import { Montserrat, Oswald } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Logo from '@/components/Logo';
import ChatWidget from '@/components/ChatWidget';
import { media } from '@/lib/media';
import { site, fullAddress } from '@/lib/site';

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', weight: ['300', '400', '600', '800'], display: 'swap' });
const oswald = Oswald({ subsets: ['latin'], variable: '--font-oswald', weight: ['500', '600', '700'], display: 'swap' });

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    // Same home page title and description as the old site, to protect search ranking after the switch.
    default: 'Best Real Estate Agents in Ontario Homes for Sale & Rent',
    template: '%s | Get Home Realty',
  },
  description:
    'Looking to buy or sell a home in GTA? Get Home Realty offers top real estate brokerage services, expert agents, and exclusive property listings. Contact us!',
  // The share picture is app/opengraph-image.jpg (applies to every page).
  openGraph: { type: 'website', siteName: site.name, locale: 'en_CA' },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
};

export const viewport = { themeColor: '#d2161e' };

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: site.legalName,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  slogan: site.tagline,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postal,
    addressCountry: site.address.country,
  },
  areaServed: 'Greater Toronto Area, Ontario',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-CA" data-scroll-behavior="smooth" className={`${montserrat.variable} ${oswald.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:p-2">
          Skip to content
        </a>
        <HideOnLanding><Header logo={<Logo />} /></HideOnLanding>
        <main id="main">{children}</main>
        <HideOnLanding>
          <Footer logo={<Logo light />} socialPhotos={[media('social-1'), media('social-2')].map((x) => x ?? 'photo')} socialTiles={Object.fromEntries(Object.keys(site.social).map((k) => [k, media(`social-${k}`)]))} />
          <ChatWidget />
        </HideOnLanding>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <noscript><p className="p-4 text-center text-sm">Call us at {site.phone} · {fullAddress}</p></noscript>
      </body>
    </html>
  );
}
