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
<p>Last updated: December 15, 2020</p>
<p>This Cookie Policy explains how Get Home Realty ("Company", "we", "us", and "our") uses cookies and similar technologies to recognize you when you visit our websites at ${site.url}, ("Websites"). It explains what these technologies are and why we use them, as well as your rights to control our use of them.</p>
<p>In some cases we may use cookies to collect personal information, or that becomes personal information if we combine it with other information.</p>
<h3>What are cookies?</h3>
<p>Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.</p>
<p>Cookies set by the website owner (in this case, Get Home Realty) are called "first party cookies". Cookies set by parties other than the website owner are called "third party cookies". Third party cookies enable third party features or functionality to be provided on or through the website (e.g. like advertising, interactive content and analytics). The parties that set these third party cookies can recognize your computer both when it visits the website in question and also when it visits certain other websites.</p>
<h3>Why do we use cookies?</h3>
<p>We use first and third party cookies for several reasons. Some cookies are required for technical reasons in order for our Websites to operate, and we refer to these as "essential" or "strictly necessary" cookies. Other cookies also enable us to track and target the interests of our users to enhance the experience on our Online Properties. Third parties serve cookies through our Websites for advertising, analytics and other purposes. This is described in more detail below.</p>
<p>The specific types of first and third party cookies served through our Websites and the purposes they perform are described below (please note that the specific cookies served may vary depending on the specific Online Properties you visit).</p>
<p>Cookies can be "Persistent" or "Session" Cookies. Persistent Cookies remain on Your personal computer or mobile device when You go offline, while Session Cookies are deleted as soon as You close Your web browser.</p>
<p>We use both Session and Persistent Cookies for the purposes set out below:</p>
<ul>
<li><p><strong>Necessary / Essential Cookies</strong></p><p>Type: Session Cookies</p><p>Administered by: Us</p><p>Purpose: These Cookies are essential to provide You with services available through the Website and to enable You to use some of its features. They help to authenticate users and prevent fraudulent use of user accounts. Without these Cookies, the services that You have asked for cannot be provided, and We only use these Cookies to provide You with those services.</p></li>
<li><p><strong>Cookies Policy / Notice Acceptance Cookies</strong></p><p>Type: Persistent Cookies</p><p>Administered by: Us</p><p>Purpose: These Cookies identify if users have accepted the use of cookies on the Website.</p></li>
<li><p><strong>Functionality Cookies</strong></p><p>Type: Persistent Cookies</p><p>Administered by: Us</p><p>Purpose: These Cookies allow us to remember choices You make when You use the Website, such as remembering your login details or language preference. The purpose of these Cookies is to provide You with a more personal experience and to avoid You having to re-enter your preferences every time You use the Website.</p></li>
</ul>
<h3>Other tracking technologies</h3>
<p>Cookies are not the only way to recognize or track visitors to a website. We may use other, similar technologies from time to time, like web beacons (sometimes called "tracking pixels" or "clear gifs"). These are tiny graphics files that contain a unique identifier that enable us to recognize when someone has visited our Websites or opened an e-mail including them. This allows us, for example, to monitor the traffic patterns of users from one page within a website to another, to deliver or communicate with cookies, to understand whether you have come to the website from an online advertisement displayed on a third-party website, to improve site performance, and to measure the success of e-mail marketing campaigns. In many instances, these technologies are reliant on cookies to function properly, and so declining cookies will impair their functioning.</p>
<h3>Targeted advertising</h3>
<p>Third parties may serve cookies on your computer or mobile device to serve advertising through our Websites. These companies may use information about your visits to this and other websites in order to provide relevant advertisements about goods and services that you may be interested in. They may also employ technology that is used to measure the effectiveness of advertisements. This can be accomplished by them using cookies or web beacons to collect information about your visits to this and other sites in order to provide relevant advertisements about goods and services of potential interest to you. The information collected through this process does not enable us or them to identify your name, contact details or other details that directly identify you unless you choose to provide these.</p>
<h3>Cookie Policy Update</h3>
<p>We may update this Cookie Policy from time to time in order to reflect, for example, changes to the cookies we use or for other operational, legal or regulatory reasons. Please therefore re-visit this Cookie Policy regularly to stay informed about our use of cookies and related technologies.</p>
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
