// The site's original content, used once to fill the database the first time the
// site starts (lib/db.js). After that, everything is edited in the admin (/admin)
// and read from the database; changing this file does not change the live site.
import { slugify } from './format';
import teamData from './data/team.json';
import reviewData from './data/testimonials.json';
import morePrecon from './data/precon.json';
import blogData from './data/blog.json';
import privacyData from './data/privacy-policy.json';
import termsData from './data/terms-and-conditions.json';
import reviewVideoData from './data/review-videos.json';
import seoData from './data/seo.json';

// Featured pre-construction projects ("Listed By Get Home Realty"), newest first.
// type, est. completion, builder and size are from each project's detail page.
const featured = [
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

// Featured pre-construction projects, with the address and URL slug filled in.
export const preconDefaults = featured.concat(morePrecon).map((p) => ({
  ...p,
  address: p.address || `${p.area}, ${p.city}, ON`,
  slug: p.slug || `${slugify(p.name.replace('@', 'at'))}-${slugify(p.city)}-${p.code}`,
}));

export const teamDefaults = teamData;
export const testimonialDefaults = reviewData;
export const postDefaults = blogData;
// Client review videos (Instagram reels) with their cover pictures in /public/images.
export const reviewVideoDefaults = reviewVideoData;
// Page titles and Google descriptions set in the admin's SEO screen.
export const seoDefaults = seoData;

// YouTube videos from the Featured Videos page, in the same order, with their
// YouTube titles (shortened and tidied, hashtags and emoji removed).
export const videoDefaults = [
  { id: 'F2eAqV8GUTU', title: "Understanding RECO Guidelines" },
  { id: 'ErtUciG4afs', title: "Do You Need a Lot of Money to Buy a Home?" },
  { id: '-exb9pl911k', title: "1012-85 Emmett Ave: 4-Bedroom Condo in Toronto" },
  { id: 'BcREq2qKGOU', title: "Buying a House in This Market? Tips from Realtor Poornima" },
  { id: '4fVACFcOdvY', title: "Should You Buy a House with High Interest Rates?" },
  { id: '6BTow42Zv0g', title: "Get Home Realty: A Success Story" },
  { id: 'VkinQTfiYow', title: "The Leasing Process and Rental Scams, with Realtor Veena" },
  { id: 'L4H_cvuBkKQ', title: "What Is the FHSA? With Realtor Raghu Juluri" },
  { id: 'LzVmzC0rp2I', title: "Why the Bank of Canada Held at 5%, with Raghu Juluri" },
  { id: 'b7PwzUQTTqg', title: "Buying Land in Ontario? 5 Things to Consider First" },
  { id: 'P_sW059F1QM', title: "Moving to Canada? We Guide You to Your New Home" },
  { id: 'VcYaC10uFl0', title: "Winter Tips for Ontario Homeowners, with Realtor Naveen Pirati" },
  { id: 'E-m4ek4M4xc', title: "Tarion Warranty Explained, with Broker Veena Marpina" },
  { id: 'OhAlHVAwvEo', title: "10 Steps to Prepare Your Home for a Successful Sale" },
  { id: 'cBGCYczHuRo', title: "Happy New Year 2024 from Team Get Home Realty" },
  { id: '-GGKw-bLcHw', title: "Hamilton's Housing Market" },
  { id: 'SC_fvuI7-8k', title: "Hassle-Free Closing with the FHSA" },
  { id: '-EqpRh9YTrg', title: "Toronto Telugu Community Summer Picnic" },
  { id: '7-y9hUVVWPQ', title: "How to Choose Your Realtor, with Raghu Juluri" },
  { id: 'lL3icF31Rbg', title: "Get Home Realty Sponsors Scarborough Cricket (TDCA)" },
  { id: 'Ae4fMwUf7Qo', title: "Gala Night" },
  { id: '6Jz7blxIq0o', title: "Get Home Realty Brokerage: A Tradition of Trust" },
  { id: 'kg-p5ODgr-Q', title: "Client Satisfaction at Get Home Realty" },
];

export const neighbourhoodDefaults = [
  'Toronto', 'Kitchener', 'Waterloo', 'Mississauga', 'Brampton', 'Oakville',
  'Burlington', 'Pickering', 'Markham', 'Caledon', 'Vaughan', 'Milton',
];

// "Numbers Speaks" figures shown on the About and Franchise pages.
export const numberDefaults = [
  ['$2+', 'Billion Sales', 'money'],
  ['3', 'Franchise', 'shop'],
  ['1500+', 'Happy Clients', 'people'],
  ['30-40%', 'ROI in second year', 'roi'],
  ['3 GTA', 'Regions', 'map'],
  ['50+', 'Realtors family', 'home'],
];

// Legal pages. The cookie policy text is filled in with the brokerage's details.
const cookieHtml = (site, fullAddress) => `<h1>COOKIE POLICY</h1>
<p>Last updated: December 23, 2026</p>
<p>This Cookie Policy explains how Get Home Realty ("we", "us", "our") uses cookies and similar technologies on ${site.url} (the "Website"), and the choices you have. It should be read together with our <a href="/privacy-policy">Privacy Policy</a>.</p>
<h3>What are cookies?</h3>
<p>Cookies are small text files that a website stores in your browser. They let the site remember something between pages or visits, such as a choice you made. "Similar technologies" include your browser's own storage, which works in much the same way.</p>
<p>Cookies set by the website you are visiting are called first-party cookies. Cookies set by another company whose content appears on the page, such as a map or a video, are called third-party cookies.</p>
<h3>Your choice</h3>
<p>The first time you visit, a notice at the bottom of the page asks which cookies you accept. You can accept all, reject everything that is not required, or choose by category. Nothing optional is loaded until you agree to it.</p>
<p>You can change or withdraw your choice at any time using the "Cookie settings" link at the bottom of every page.</p>
<h3>Cookies we use</h3>
<ul>
<li><p><strong>Necessary</strong></p><p>Set by: Us</p><p>What it is: one cookie named ghr_consent, kept for about six months, that remembers your cookie choice so we do not ask on every page. Your browser also remembers, until you close the tab, that you closed the chat window.</p><p>Can you turn it off? No. The Website needs it to work and to respect your choice. It does not identify you and is not used to track you.</p></li>
<li><p><strong>Maps and social media</strong></p><p>Set by: Google and Instagram</p><p>What it is: Google Maps and Instagram posts shown on some of our pages. They are loaded from Google and Instagram, which receive your IP address and may set their own cookies under their own privacy policies.</p><p>Can you turn it off? Yes. They load only if you accept this category, or if you press "Show" on one particular map or post.</p></li>
<li><p><strong>Visit statistics</strong></p><p>Set by: Not in use</p><p>What it is: we do not count or analyse visits to the Website today. The setting records your preference so that we can respect it if we add visit statistics later. If we do, we will update this policy first.</p><p>Can you turn it off? Yes.</p></li>
</ul>
<h3>Videos</h3>
<p>Videos on the Website play through YouTube's privacy-enhanced player. When you play a video, YouTube receives your IP address and may store information in your browser under its own privacy policy.</p>
<h3>What we do not use</h3>
<p>We do not use advertising cookies, we do not build profiles of visitors, and we do not sell or share information about your browsing with advertisers.</p>
<h3>Managing cookies in your browser</h3>
<p>You can also block or delete cookies in your browser's settings. If you block all cookies, the Website will still work, but it will ask for your cookie choice again on each visit.</p>
<h3>Other websites</h3>
<p>The Website links to other sites, including WhatsApp, Facebook, Instagram, LinkedIn, YouTube and builders' websites. Once you leave our Website, the other site's own cookie and privacy policies apply.</p>
<h3>Changes to this policy</h3>
<p>We will update this Cookie Policy if the cookies we use change, or if the law changes, and we will show the new date at the top of this page.</p>
<h3>Contact Us</h3>
<p>If you have any questions about this Cookie Policy, You can contact us:</p>
<ul>
<li><p>By email: <a href="mailto:${site.email}">${site.emailLabel}</a></p></li>
<li><p>By visiting this page on our website: <a href="/contact">${site.url}/contact</a></p></li>
<li><p>By phone number: <a href="${site.phoneHref}">${site.phone}</a></p></li>
<li><p>By address: ${fullAddress}</p></li>
</ul>`;

export const pageDefaults = (site, fullAddress) => [
  { slug: 'privacy-policy', title: 'Privacy Policy', ...privacyData },
  { slug: 'terms-and-conditions', title: 'Terms and Conditions', ...termsData },
  { slug: 'cookie-policy', title: 'Cookie Policy', metaTitle: 'Cookie Policy', description: 'How Get Home Realty uses cookies and similar technologies on gethomerealty.ca.', html: cookieHtml(site, fullAddress) },
];
