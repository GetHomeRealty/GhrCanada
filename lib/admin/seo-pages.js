// Website pages that can be tuned in admin > SEO. Each entry loads the page's own
// module so the admin can show its built-in title and description as the default.
// Blog posts, projects and agent profiles have their own SEO fields on their edit pages.
const calc = (type) => ({ props: { params: Promise.resolve({ type }) }, load: () => import('@/app/calculator/[type]/page') });

export const seoPageGroups = [
  ['Main pages', [
    { path: '/', label: 'Home', load: () => import('@/app/page') },
    { path: '/about', label: 'About us', load: () => import('@/app/about/page') },
    { path: '/our-team', label: 'Our team', load: () => import('@/app/our-team/page') },
    { path: '/contact', label: 'Contact', load: () => import('@/app/contact/page') },
    { path: '/testimonials', label: 'Testimonials', load: () => import('@/app/testimonials/page') },
    { path: '/featured-videos', label: 'Client review videos', load: () => import('@/app/featured-videos/page') },
    { path: '/real-estate-news', label: 'Real estate news (blog)', load: () => import('@/app/real-estate-news/page') },
  ]],
  ['Buy & sell', [
    { path: '/properties', label: 'Properties for sale', load: () => import('@/app/properties/page') },
    { path: '/pre-construction', label: 'Pre-construction', load: () => import('@/app/pre-construction/page') },
    { path: '/featured-pre-construction', label: 'Featured pre-construction', load: () => import('@/app/featured-pre-construction/page') },
    { path: '/featured-properties', label: 'Featured properties', load: () => import('@/app/featured-properties/page') },
    { path: '/exclusive-listing', label: 'Exclusive listings', load: () => import('@/app/exclusive-listing/page') },
    { path: '/open-house-properties', label: 'Open houses', load: () => import('@/app/open-house-properties/page') },
    { path: '/sold-listings', label: 'Sold listings', load: () => import('@/app/sold-listings/page') },
    { path: '/foreclosure', label: 'Foreclosure', load: () => import('@/app/foreclosure/page') },
    { path: '/map-search', label: 'Map search', load: () => import('@/app/map-search/page') },
    { path: '/show-my-property-value', label: 'Home value', load: () => import('@/app/show-my-property-value/page') },
    { path: '/new-listing-alert', label: 'New listing alerts', load: () => import('@/app/new-listing-alert/page') },
    { path: '/neighbourhood-alert', label: 'Neighbourhood alerts', load: () => import('@/app/neighbourhood-alert/page') },
    { path: '/market-report', label: 'Market report', load: () => import('@/app/market-report/page') },
    { path: '/registration', label: 'Registration', load: () => import('@/app/registration/page') },
  ]],
  ['Calculators', [
    { path: '/calculator/mortgage-calculator', label: 'Mortgage calculator', ...calc('mortgage-calculator') },
    { path: '/calculator/land-transfer-tax-calculator', label: 'Land transfer tax calculator', ...calc('land-transfer-tax-calculator') },
    { path: '/calculator/cmhc-calculator', label: 'CMHC calculator', ...calc('cmhc-calculator') },
    { path: '/calculator/mac-calculator', label: 'Mortgage affordability calculator', ...calc('mac-calculator') },
  ]],
  ['Join us', [
    { path: '/careers', label: 'Careers', load: () => import('@/app/careers/page') },
    { path: '/join-now', label: 'Join now', load: () => import('@/app/join-now/page') },
    { path: '/franchise', label: 'Franchise', load: () => import('@/app/franchise/page') },
  ]],
  ['Legal', [
    { path: '/privacy-policy', label: 'Privacy policy', load: () => import('@/app/privacy-policy/page') },
    { path: '/cookie-policy', label: 'Cookie policy', load: () => import('@/app/cookie-policy/page') },
    { path: '/terms-and-conditions', label: 'Terms and conditions', load: () => import('@/app/terms-and-conditions/page') },
  ]],
];

export const seoPaths = new Set(seoPageGroups.flatMap(([, pages]) => pages.map((p) => p.path)));
