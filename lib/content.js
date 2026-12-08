// Brokerage-owned content, copied from the current gethomerealty.ca.
// Team, reviews, guides and legal text live in lib/data/*.json.
import { slugify } from './format';
import { site } from './site';
import teamData from './data/team.json';
import reviewData from './data/testimonials.json';
import morePrecon from './data/precon.json';

// Featured pre-construction projects ("Listed By Get Home Realty"), newest first.
// type, est. completion, builder and size are from each project's detail page.
const precon = [
  { name: 'Mila By Madison', area: 'Danielle Moore Cir', city: 'Scarborough', rooms: '3-5', sqft: '1917 - 2413', from: 1049990, to: 1949990, type: 'Townhouse', year: 2026, builder: 'Madison Homes', code: 'ap00262' },
  // Keeps the old URL (roseheaven-…) so links and rankings carry over.
  { name: 'The Mayfield Collection.', area: 'Tweedhill Ave', city: 'Caledon', rooms: '2-4', sqft: '2187 - 3993', from: 1340921, to: 1859990, type: 'Single Family Home', year: 2027, builder: 'Rosehaven Homes', code: 'ap00261', slug: 'roseheaven-caledon-ap00261' },
  { name: 'SouthCal @ ARISTA', area: 'Hwy 410 & Hurontario St', city: 'Caledon', rooms: '3-4', sqft: '1990 - 3085', from: 1139990, to: 1334990, type: 'Single Family Home', year: 2027, builder: 'ARISTA Homes', code: 'ap00260' },
  { name: 'SouthCal @ ARISTA', area: 'Hwy 410 & Hurontario St', city: 'Caledon', rooms: '3-4', sqft: '1615 - 2290', from: 759990, to: 899990, type: 'Townhouse', year: 2027, builder: 'ARISTA Homes', code: 'ap00259' },
  { name: 'The Conservancy', area: 'Conservancy Dr', city: 'Ottawa', rooms: '3-5', sqft: '2159 - 4379', from: 684947, to: 1144990, type: 'Single Family Home', year: 2027, builder: 'Caivan', code: 'ap00258' },
  { name: 'Erin Glen-Cachet', area: 'Erin', city: 'Erin', rooms: '3-4', sqft: '1428 - 2558', from: 929990, to: 1239990, type: 'Single Family Home', year: 2026, builder: 'Cachet Homes', code: 'ap00257', slug: 'erin-glen-cachet-on-ap00257', address: 'Erin, ON, Ca' },
  { name: 'Cachet Binbrook', area: 'Alway Rd', city: 'Hamilton', rooms: '3-4', sqft: '1404 - 2908', from: 899990, to: 1139990, type: 'Single Family Home', year: 2026, builder: 'Cachet Homes', code: 'ap00256' },
  { name: 'Cachet Binbrook', area: 'Alway Rd', city: 'Hamilton', rooms: '3-4', sqft: '1513 - 2106', from: 739990, to: 829990, type: 'Townhouse', year: 2026, builder: 'Cachet Homes', code: 'ap00255' },
  { name: 'The Heathwoods at Lambeth', area: 'Heathwoods Ave', city: 'London', rooms: '2-4', sqft: '1525', from: 649800, type: 'Townhouse', year: 2026, builder: 'Ridgeview Homes', code: 'ap00254' },
  { name: 'Milton Village', area: 'Regional Rd 25 & Louis St. Laurent Ave', city: 'Milton', rooms: '2-4', sqft: '1620', from: 1059990, type: 'Single Family Home', year: 2026, builder: 'GREAT GULF', code: 'ap00253' },
  { name: 'Milton Village', area: 'Regional Rd 25 & Louis St. Laurent Ave', city: 'Milton', rooms: '2-4', sqft: '1505 - 2560', from: 919990, to: 1069990, type: 'Townhouse', year: 2026, builder: 'GREAT GULF', code: 'ap00252' },
  { name: 'Westfield', area: 'Gladmary Dr', city: 'Brampton', rooms: '2-4', sqft: '1975', from: 1125990, type: 'Single Family Home', year: 2026, builder: 'GREAT GULF', code: 'ap00250' },
  { name: 'Five Creeks Estates', area: 'Blind Line & Hansen Blvd', city: 'Orangeville', rooms: '2-5', sqft: '1565 - 4525', from: 814990, to: 1437990, type: 'Single Family Home', year: 2026, builder: 'GREAT GULF', code: 'ap00249' },
  { name: 'Winchester Estates', area: '2375 Ritson Rd N', city: 'Oshawa', rooms: '3-4', sqft: '', from: 849900, to: 1179900, type: 'Townhouse', year: 2026, builder: 'Menkes Developments Ltd.', code: 'ap00248' },
  { name: 'Stone Rose', area: 'Montrose Rd', city: 'Niagara Falls', rooms: '2-4', sqft: '', from: 569900, type: 'Townhouse', year: 2026, builder: 'Hunt Design Associates Inc. and One Riser Designs', code: 'ap00247' },
  { name: 'The Townmanors of Brownsville', area: 'Main St & Cooper Dr', city: 'Schomberg', rooms: '2-4', sqft: '1663 - 2141', from: 900000, type: 'Townhouse', year: 2026, builder: 'Sunny Communities', code: 'ap00245' },
  { name: 'The Heights of Harmony', area: 'Honeycomb Path', city: 'Oshawa', rooms: '3-4', sqft: '1466 - 2079', from: 639900, to: 849900, type: 'Townhouse', year: 2026, builder: 'Minto Group', code: 'ap00244' },
  { name: 'Union Village', area: '16th Ave', city: 'Markham', rooms: '2-3', sqft: '2621 - 4361', from: 1909900, to: 2859900, type: 'Single Family Home', year: 2027, builder: 'Metropia and Minto Group', code: 'ap00243' },
  { name: 'Meadow Towns', area: '3 Lawson Rd', city: 'Courtice', rooms: '2-3', sqft: '1459 - 2334', from: 819990, to: 946990, type: 'Townhouse', year: 2026, builder: 'Esquire Homes', code: 'ap00242' },
  { name: '75 James', area: '75 James St S', city: 'Hamilton', rooms: '1-2', sqft: '476 - 770', from: 299990, to: 473990, type: 'Condo / Apt', year: 2026, builder: 'Liuna, The Hi-Rise Group Inc. and Fengate', code: 'ap00241' },
]
  // The rest of the current site's featured projects (lib/data/precon.json).
  .concat(morePrecon)
  .map((p) => ({
  ...p,
  address: p.address || `${p.area}, ${p.city}, ON`,
  slug: p.slug || `${slugify(p.name.replace('@', 'at'))}-${slugify(p.city)}-${p.code}`,
}));

export const getPrecon = () => precon;
export const getPreconProject = (slug) => precon.find((p) => p.slug === slug) || null;

// All agents, in the same order as the current Our Team page.
// bio: paragraphs from each agent's profile page.
export const team = teamData;
export const getMember = (slug) => team.find((m) => m.slug === slug) || null;
export const teamRoles = [...new Set(team.map((m) => m.role))];

// Every published review (newest first), word for word as clients wrote them.
export const testimonials = reviewData;

// YouTube videos from the Featured Videos page, in the same order.
export const videos = [
  'F2eAqV8GUTU', 'ErtUciG4afs', '-exb9pl911k', 'BcREq2qKGOU', '4fVACFcOdvY', '6BTow42Zv0g', 'VkinQTfiYow', 'L4H_cvuBkKQ',
  'LzVmzC0rp2I', 'b7PwzUQTTqg', 'P_sW059F1QM', 'VcYaC10uFl0', 'E-m4ek4M4xc', 'OhAlHVAwvEo', 'cBGCYczHuRo', '-GGKw-bLcHw',
  'SC_fvuI7-8k', '-EqpRh9YTrg', '7-y9hUVVWPQ', 'lL3icF31Rbg', 'Ae4fMwUf7Qo', '6Jz7blxIq0o', 'kg-p5ODgr-Q',
].map((id, i) => ({ id, title: i === 0 ? 'Understanding RECO Guidelines' : i === 1 ? 'Do You Need A Lot of Money to Buy a Home?' : `Get Home Realty video ${i + 1}` }));

export const neighbourhoods = [
  'Toronto', 'Kitchener', 'Waterloo', 'Mississauga', 'Brampton', 'Oakville',
  'Burlington', 'Pickering', 'Markham', 'Caledon', 'Vaughan', 'Milton',
];

export const buyerTypes = {
  Buyer: ['First Time Home Buyer', 'Foreclosure Home Buyer', 'Affordable Home Buyer', 'Pre-construction Condo Buyer', 'Apartment/Condo Buyer', 'Luxury Home Buyer', 'Commercial Buyer'],
  Seller: ['First Time Home Seller', 'Undecided Home Seller', 'Future Home Seller'],
  Renter: ['Apartment/Condo Renter', 'House Renter', 'Commercial Lease'],
};

// "Numbers Speaks" figures shown on the About and Franchise pages.
export const numbers = [
  ['$2+', 'Billion Sales', 'money'],
  ['3', 'Franchise', 'shop'],
  ['1500+', 'Happy Clients', 'people'],
  ['30-40%', 'ROI in second year', 'roi'],
  ['3 GTA', 'Regions', 'map'],
  ['50+', 'Realtors family', 'home'],
];

// An agent's social icons: their own page where they have one (team.json `social`),
// otherwise the brokerage's page. Returns [network, url, isOwn] in the site.social order.
export const agentSocial = (m) => Object.entries(site.social).map(([k, href]) => [k, m.social?.[k] || href, Boolean(m.social?.[k])]);
