// Brokerage content for the public pages, read from the database (edited in /admin).
// Server-only. Browser components get site details from useSite() (components/SiteProvider).
import { cache } from 'react';
import { list, get, getSettings } from './store';
import { siteDefaults, fullAddressOf, telHref } from './site';

const strip = ({ _id, _updated, ...d }) => d;

// Brokerage details (Settings in the admin), merged over the defaults so a missing
// field never breaks a page. phoneHref is always worked out from the phone number.
export const getSite = cache(() => {
  const s = { ...siteDefaults, ...strip(getSettings('site')) };
  s.address = { ...siteDefaults.address, ...(s.address || {}) };
  s.social = { ...siteDefaults.social, ...(s.social || {}) };
  s.rating = { ...siteDefaults.rating, ...(s.rating || {}) };
  if (s.rating.score === '' || s.rating.score == null) s.rating.score = null;
  else s.rating.score = Number(s.rating.score);
  s.phoneHref = telHref(s.phone);
  s.url = siteDefaults.url; // comes from SITE_URL, not the admin
  return s;
});
export const getFullAddress = () => fullAddressOf(getSite());

// Featured pre-construction projects ("Listed By Get Home Realty"), in admin order.
export const getPrecon = cache(() => list('precon').filter((p) => !p.hidden).map(strip));
export const getPreconProject = (slug) => getPrecon().find((p) => p.slug === slug) || null;

// Agents, in the admin's order (same order as the Our Team page).
// Agents' own phone numbers stay in the admin only; the public site shows the office number.
export const getTeam = cache(() => list('team').filter((m) => !m.hidden).map(strip).map(({ phone, ...m }) => m));
export const getMember = (slug) => getTeam().find((m) => m.slug === slug) || null;
export const getTeamRoles = () => [...new Set(getTeam().map((m) => m.role))];

// Client reviews, newest first (admin order), word for word.
export const getTestimonials = cache(() => list('testimonials').filter((t) => !t.hidden).map(strip));

// YouTube videos on the Featured Videos page.
export const getVideos = cache(() => list('videos').filter((v) => !v.hidden).map(strip));
export const getReviewVideos = cache(() => list('reviewVideos').filter((v) => !v.hidden && (v.video || v.instagram)).map(strip));

// Featured Neighbourhoods on the home page (city names).
export const getNeighbourhoods = cache(() => list('neighbourhoods').filter((n) => !n.hidden).map((n) => n.name));

// "Numbers Speaks" figures (About, Franchise, home stats): [value, label, icon].
export const getNumbers = cache(() => list('numbers').filter((n) => !n.hidden).map((n) => [n.value, n.label, n.icon]));

// Legal pages (privacy, terms, cookies).
export const getPage = (slug) => {
  const p = get('pages', slug);
  return p ? strip(p) : null;
};

export const buyerTypes = {
  Buyer: ['First Time Home Buyer', 'Foreclosure Home Buyer', 'Affordable Home Buyer', 'Pre-construction Condo Buyer', 'Apartment/Condo Buyer', 'Luxury Home Buyer', 'Commercial Buyer'],
  Seller: ['First Time Home Seller', 'Undecided Home Seller', 'Future Home Seller'],
  Renter: ['Apartment/Condo Renter', 'House Renter', 'Commercial Lease'],
};

// An agent's social icons: their own page where they have one (team `social`),
// otherwise the brokerage's page. Returns [network, url, isOwn] in the site.social order.
export const agentSocial = (m, site = getSite()) =>
  Object.entries(site.social).map(([k, href]) => [k, m.social?.[k] || href, Boolean(m.social?.[k])]);
