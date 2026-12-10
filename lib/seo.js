import { getSite } from './content';

// Search-engine helpers: keyword lists and schema.org structured data (JSON-LD).
// Site-wide keywords can be changed in admin > Settings > SEO.

export const defaultKeywords = [
  'Get Home Realty', 'real estate brokerage Mississauga', 'real estate agents GTA', 'realtor Mississauga',
  'Telugu realtors Toronto', 'Indian real estate brokerage Toronto', 'homes for sale Mississauga', 'homes for sale GTA',
  'buy a home Ontario', 'sell my house Mississauga', 'pre-construction condos GTA', 'first time home buyer Ontario',
];

// Extra keywords for each main page (added to the site-wide list).
export const pageKeywords = {
  home: ['best real estate agents in Ontario', 'homes for sale and rent', 'Toronto real estate', 'Brampton realtor', 'Milton realtor'],
  about: ['about Get Home Realty', 'trusted realtor GTA', 'real estate brokerage Ontario'],
  team: ['our real estate agents', 'Telugu real estate agents', 'Mississauga realtors', 'GTA realtor team'],
  contact: ['contact real estate agent', 'Mississauga real estate office', 'free real estate consultation'],
  careers: ['real estate careers Mississauga', 'realtor jobs GTA', 'join a real estate brokerage'],
  join: ['join Get Home Realty', 'real estate agent opportunities', 'brokerage for new agents Ontario'],
  franchise: ['real estate franchise Ontario', 'brokerage franchise opportunity'],
  precon: ['pre-construction homes GTA', 'new condos Toronto', 'new townhomes Mississauga', 'VIP pre-construction access'],
  properties: ['properties for sale Mississauga', 'MLS listings GTA', 'houses for sale Toronto', 'condos for sale'],
  sold: ['sold prices GTA', 'recently sold homes Mississauga', 'home sold history'],
  valuation: ['free home evaluation', 'what is my home worth', 'home value Mississauga'],
  alerts: ['new listing alerts', 'neighbourhood alerts', 'homes for sale email alerts'],
  videos: ['client review videos', 'Get Home Realty reviews', 'real estate client testimonials GTA', 'happy home buyers Mississauga', 'Telugu realtor reviews'],
  testimonials: ['Get Home Realty reviews', 'realtor reviews Mississauga', 'client testimonials'],
  news: ['real estate news Ontario', 'home buying guides', 'GTA housing market'],
  calculators: ['mortgage calculator Canada', 'land transfer tax calculator Ontario', 'CMHC insurance calculator', 'mortgage affordability calculator'],
  foreclosure: ['foreclosure homes Mississauga', 'power of sale GTA', 'bank owned homes Ontario'],
  exclusive: ['exclusive listings GTA', 'off-market homes Mississauga'],
  report: ['real estate market report Ontario', 'home buyer guide', 'home seller guide'],
  openhouse: ['open houses Mississauga', 'open house this weekend GTA'],
  map: ['map search homes for sale', 'GTA real estate map'],
};

// Turn a comma/line separated admin field into a clean list.
export const splitKeywords = (v) => (Array.isArray(v) ? v : String(v || '').split(/[,\n]/)).map((k) => k.trim()).filter(Boolean);

// The site-wide list: admin > Settings > SEO, or the built-in one.
export function siteKeywords() {
  const own = splitKeywords(getSite().seo?.keywords);
  return own.length ? own : defaultKeywords;
}

// A page's keywords: its own first, then the site-wide list.
export const keywordsFor = (key, extra = []) => [...new Set([...splitKeywords(extra), ...(pageKeywords[key] || []), ...siteKeywords()])];

// Wraps a page's static metadata so its keywords are read fresh on every render
// (they change when Settings are saved): export const generateMetadata = withKeywords('about', {...}).
export const withKeywords = (key, metadata) => () => ({ ...metadata, keywords: keywordsFor(key) });

// Search results show about 160 characters of a description: cut longer text at a word.
export const clipText = (t, max = 158) => {
  const s = String(t || '').replace(/\s+/g, ' ').trim();
  return s.length <= max ? s : `${s.slice(0, s.lastIndexOf(' ', max - 1)).replace(/[,;:.\-–]+$/, '')}…`;
};
// Results show about 60 characters of a title. The layout adds " | Get Home Realty" (18).
export const fitsWithBrand = (t) => String(t).length + 18 <= 60;

export const breadcrumbLd = (url, items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${url}${path}` })),
});

// <JsonLd data={...} /> renders one or more schema.org objects.
export function JsonLd({ data }) {
  const list = (Array.isArray(data) ? data : [data]).filter(Boolean);
  return list.map((d, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, '\u003c') }} />
  ));
}
