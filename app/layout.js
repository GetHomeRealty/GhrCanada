import HideOnLanding from '@/components/HideOnLanding';
import { Inter_Tight, Montserrat } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Logo from '@/components/Logo';
import ChatWidget from '@/components/ChatWidget';
import { media } from '@/lib/media';
import { siteDefaults } from '@/lib/site';
import { getSite, getFullAddress, getNumbers, getTestimonials } from '@/lib/content';
import SiteProvider from '@/components/SiteProvider';
import { siteKeywords, JsonLd, HOME_TITLE, HOME_DESCRIPTION } from '@/lib/seo';
import CookieBar from '@/components/CookieBar';

// Inter Tight is the site font; Montserrat is only for the hero's "GET HOME" word.
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', weight: ['800'], display: 'swap' });
const interTight = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight', weight: ['200', '300', '400', '500', '600', '700', '800'], display: 'swap' });

export function generateMetadata() {
  const site = getSite();
  const seo = site.seo || {};
  return {
    metadataBase: new URL(siteDefaults.url),
    title: {
      // Same home page title and description as the old site, to protect search ranking after the switch.
      default: HOME_TITLE,
      template: '%s | Get Home Realty',
    },
    description: HOME_DESCRIPTION,
    // Site-wide keywords (admin > Settings > SEO). Pages add their own on top.
    keywords: siteKeywords(),
    applicationName: site.name,
    authors: [{ name: site.legalName || site.name, url: siteDefaults.url }],
    creator: site.name,
    publisher: site.legalName || site.name,
    category: 'Real Estate',
    formatDetection: { telephone: true, email: true, address: true },
    // The share picture is app/opengraph-image.jpg (applies to every page).
    openGraph: { type: 'website', siteName: siteDefaults.name, locale: 'en_CA' },
    twitter: { card: 'summary_large_image' },
    alternates: { canonical: '/' },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
    // Search Console / Bing ownership codes (admin > Settings > SEO).
    verification: { google: seo.google || undefined, other: seo.bing ? { 'msvalidate.01': seo.bing } : undefined },
    other: { 'geo.region': 'CA-ON', 'geo.placename': site.address?.city || 'Mississauga' },
  };
}

export const viewport = { themeColor: '#d2161e' };

const orgJsonLdOf = (site) => {
  const url = siteDefaults.url;
  const sameAs = Object.values(site.social || {}).filter(Boolean);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'RealEstateAgent',
      '@id': `${url}/#organization`,
      name: site.name,
      legalName: site.legalName,
      url,
      logo: `${url}/images/logo.png`,
      image: `${url}/opengraph-image.jpg`,
      telephone: site.phone,
      email: site.email,
      slogan: site.tagline,
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        postalCode: site.address.postal,
        addressCountry: site.address.country,
      },
      areaServed: ['Mississauga', 'Toronto', 'Brampton', 'Oakville', 'Milton', 'Vaughan', 'Markham', 'Durham Region', 'Greater Toronto Area'].map((name) => ({ '@type': 'City', name })),
      knowsLanguage: ['English', 'Telugu'],
      contactPoint: [{ '@type': 'ContactPoint', telephone: site.phone, contactType: 'customer service', areaServed: 'CA', availableLanguage: ['English', 'Telugu'] }],
      ...(sameAs.length ? { sameAs } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${url}/#website`,
      name: site.name,
      url,
      inLanguage: 'en-CA',
      publisher: { '@id': `${url}/#organization` },
      potentialAction: { '@type': 'SearchAction', target: `${url}/properties?place={search_term_string}`, 'query-input': 'required name=search_term_string' },
    },
  ];
};

export default function RootLayout({ children }) {
  // Brokerage details from the admin (Settings), shared with browser components via useSite().
  const site = getSite();
  const fullAddress = getFullAddress();
  const shared = {
    ...site,
    fullAddress,
    happyClients: getNumbers().find((n) => n[1] === 'Happy Clients')?.[0],
    reviewCount: getTestimonials().length,
  };
  return (
    <html lang="en-CA" data-scroll-behavior="smooth" className={`${montserrat.variable} ${interTight.variable}`} suppressHydrationWarning>
      <head>
        {/* Before first paint: lets the home hero film start without flashing its end frame (VideoHero.js).
            Lives here because the root layout is only rendered once per visit. */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-motion','ok')}catch(e){}" }} />
      </head>
      <body>
        <SiteProvider value={shared}>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:p-2">
          Skip to content
        </a>
        <HideOnLanding><Header logo={<Logo />} /></HideOnLanding>
        <main id="main">{children}</main>
        <HideOnLanding>
          <Footer logo={<Logo light />} socialPhotos={[media('social-1'), media('social-2')].map((x) => x ?? 'photo')} socialTiles={Object.fromEntries(Object.keys(site.social).map((k) => [k, media(`social-${k}`)]))} />
          <ChatWidget />
          <CookieBar />
        </HideOnLanding>
        <JsonLd data={orgJsonLdOf(site)} />
        <noscript><p className="p-4 text-center text-sm">Call us at {site.phone} · {fullAddress}</p></noscript>
        </SiteProvider>
      </body>
    </html>
  );
}
