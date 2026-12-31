// The brokerage's original details. These only seed the database the first time the site
// starts; after that they are edited in the admin (Settings) and read with getSite()
// from lib/content.js (server) or useSite() from components/SiteProvider (browser).
export const siteDefaults = {
  name: 'Get Home Realty',
  legalName: 'Get Home Realty Inc., Brokerage',
  tagline: 'A Tradition of Trust',
  url: process.env.SITE_URL || 'https://gethomerealty.ca',
  phone: '+1 (905) 565-9933',
  phoneHref: 'tel:+19055659933',
  mobile: '+1 (647) 783-1851',
  whatsapp: 'https://wa.me/16477831851',
  email: 'info@gethomerealty.ca',
  // How the address is written on the current site (header, footer, contact).
  emailLabel: 'info@GetHomeRealty.ca',
  address: {
    street: '218 Export Blvd, Unit 405',
    city: 'Mississauga',
    region: 'ON',
    postal: 'L5S 0A7',
    country: 'CA',
  },
  social: {
    facebook: 'https://www.facebook.com/GetHomeRealty',
    instagram: 'https://www.instagram.com/get_home_realty_brokerage',
    linkedin: 'https://www.linkedin.com/company/get-home-realty/',
    youtube: 'https://www.youtube.com/@gethomerealty7461',
  },
  crmLogin: 'https://gethomehub.ca/',
  // Years of experience shown in the home page hero (the current site's video says "10+ Years").
  years: '10+',
  // Star rating shown in the home page hero. 4.9 from 218 reviews is the brokerage's public
  // listing figure (2026-12-08). Check it against the Google Business Profile and update both
  // numbers when they change. Set score to null to hide the rating.
  rating: { score: 4.9, count: 218, source: 'Google' },
};

export const fullAddressOf = (s) => `${s.address.street}, ${s.address.city}, ${s.address.region} ${s.address.postal}`;

// tel: link for a written phone number, e.g. '+1 (905) 565-9933' -> 'tel:+19055659933'.
export const telHref = (phone) => `tel:+${String(phone || '').replace(/\D/g, '')}`;

// Same menu as the current site. `groups` makes a wide (mega) dropdown;
// `external: true` opens in a new tab; `desc` is a one-line explanation
// shown under the link in the menu.
export const nav = [
  { label: 'Home', href: '/' },
  {
    label: 'Buy',
    children: [
      { label: 'Residential', href: '/properties?property_type=Residential' },
      { label: 'Condo', href: '/properties?property_type=Condo' },
      { label: 'Commercial', href: '/properties?property_type=Commercial' },
      { label: 'Open Houses', href: '/open-house-properties' },
    ],
  },
  {
    label: 'Sell',
    children: [
      { label: 'Home Worth', href: '/show-my-property-value' },
      { label: "Seller's Guide", href: '/blog/sellers-guide' },
    ],
  },
  { label: 'Lease', href: '/properties?transaction=Lease' },
  { label: 'Sold Listings', href: '/sold-listings' },
  {
    label: 'Pre-Construction',
    children: [
      { label: 'Pre-Construction', href: '/pre-construction' },
      { label: 'Featured Pre-Construction', href: '/featured-pre-construction' },
    ],
  },
  { label: 'Join Us', href: '/join-now' },
  { label: 'Franchise', href: '/franchise' },
  {
    label: 'About Us',
    children: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Our Team', href: '/our-team' },
      { label: 'Careers', href: '/careers' },
    ],
  },
  {
    label: "Visitor's Tools",
    groups: [
      {
        title: 'Tools',
        links: [
          { label: 'New Listing Alerts', href: '/new-listing-alert', icon: 'bell', desc: 'Get an email as soon as a home that fits your search comes on the market.' },
          { label: 'Neighbourhood Alerts', href: '/neighbourhood-alert', icon: 'pin', desc: 'Follow an area and hear about new listings and sales near you.' },
          { label: 'Just Listed', href: '/foreclosure', icon: 'tag', desc: 'Ask for the newest homes for sale, sent to you before most buyers see them.' },
          { label: 'Exclusive Listing', href: '/exclusive-listing', icon: 'key', desc: 'Request homes that are for sale but not advertised on MLS®.' },
          { label: 'Market Report', href: '/market-report', icon: 'chart', desc: 'Request a free report on prices and sales in your area.' },
          { label: 'Real Estate News', href: '/real-estate-news', icon: 'news', desc: 'Guides and articles for buyers and sellers.' },
          { label: 'School Rankings', href: 'https://www.fraserinstitute.org/school-performance', icon: 'school', external: true, desc: 'Compare Ontario schools on the Fraser Institute website (opens in a new tab).' },
        ],
      },
      {
        title: 'Calculators',
        links: [
          { label: 'Mortgage Calculator', href: '/calculator/mortgage-calculator' },
          { label: 'Land Transfer Tax Calculator', href: '/calculator/land-transfer-tax-calculator' },
          { label: 'CMHC Calculator', href: '/calculator/cmhc-calculator' },
          { label: 'Affordability Calculator', href: '/calculator/mac-calculator' },
        ],
      },
      {
        title: 'Useful Links',
        links: [
          { label: 'Market Watch Report', href: 'https://trreb.ca/index.php/market-news/market-watch', external: true },
          { label: 'Equifax Canada', href: 'https://consumer.equifax.ca/home/en_ca', external: true },
          { label: 'Land Registry', href: 'https://www.onland.ca/ui/', external: true },
          { label: 'Bank Of Canada', href: 'https://www.bankofcanada.ca/', external: true },
          { label: 'Government of Canada', href: 'https://www.canada.ca/', external: true },
          { label: 'Government of Ontario', href: 'https://www.ontario.ca/', external: true },
        ],
      },
      {
        title: "Seller's Guide",
        links: [{ label: "Seller's Guide", href: '/blog/sellers-guide' }],
      },
      {
        title: "Buyer's Guide",
        links: [
          { label: "Buyer's Guide", href: '/blog/buyers-guide' },
          { label: 'First Time Buyers', href: '/blog/first-time-buyers' },
          { label: "RRSP Home Buyer's Plan", href: '/blog/rrsp-home-buyers-plan' },
          { label: 'Mortgage For Your Home', href: '/blog/mortgage-for-your-home' },
          { label: 'GST/HST New Housing Rebate', href: '/blog/gsthst-new-housing-rebate' },
        ],
      },
      {
        title: 'Blogs',
        links: [
          { label: 'Telugu Realtors in Mississauga', href: '/blog/telugu-realtors-in-mississauga' },
          { label: 'Telugu Realtors in Toronto', href: '/blog/telugu-realtors-in-toronto' },
          { label: 'Telugu Realtors in Milton', href: '/blog/get-home-realty-trusted-telugu-realtors-in-milton' },
          { label: 'Telugu Realtors in Durham', href: '/blog/your-trusted-telugu-realtors-in-durham' },
          { label: 'Telugu Brokerage in Toronto', href: '/blog/get-home-realty-your-trusted-telugu-brokerage-in-toronto' },
          { label: 'Find Telugu Realtors Near You', href: '/blog/find-the-best-telugu-realtors-near-you-get-home-realty' },
          { label: 'Indian Real Estate Brokerage', href: '/blog/your-trusted-indian-real-estate-brokerage-in-toronto' },
          { label: 'Buying a Pre-Construction Condo', href: '/blog/buying-a-pre-construction-condo-in-the-gta' },
          { label: 'Deposits and Closing Costs', href: '/blog/pre-construction-deposits-and-closing-costs-in-ontario' },
          { label: 'Occupancy vs Final Closing', href: '/blog/interim-occupancy-vs-final-closing' },
          { label: 'Assignment Sales in Ontario', href: '/blog/assignment-sales-in-ontario' },
          { label: 'Pre-Construction Buyer Protections', href: '/blog/pre-construction-buyer-protections-in-ontario' },
        ],
      },
    ],
  },
];
