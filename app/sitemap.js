import { siteDefaults as site } from '@/lib/site';
import { allListingSlugs } from '@/lib/listings';
import { getPrecon, getTeam } from '@/lib/content';
import { getPosts } from '@/lib/blog';
import { hiddenFromGoogle } from '@/lib/seo';

export const revalidate = 3600;

export default async function sitemap() {
  const u = (p) => `${site.url}${p}`;
  const now = new Date();
  // Pages switched to "Hide from Google" in admin > SEO are left out.
  const hidden = new Set(hiddenFromGoogle());
  const fixed = [
    '/', '/properties', '/pre-construction', '/sold-listings', '/registration', '/show-my-property-value', '/new-listing-alert',
    '/neighbourhood-alert', '/about', '/our-team', '/contact', '/join-now', '/franchise', '/testimonials', '/featured-videos',
    '/calculator/mortgage-calculator', '/calculator/land-transfer-tax-calculator', '/calculator/cmhc-calculator',
    '/calculator/mac-calculator', '/privacy-policy', '/cookie-policy', '/terms-and-conditions', '/careers', '/featured-pre-construction',
    '/featured-properties', '/open-house-properties', '/map-search', '/foreclosure', '/exclusive-listing', '/market-report',
    '/real-estate-news',
  ].filter((p) => !hidden.has(p)).map((p) => ({ url: u(p), lastModified: now, changeFrequency: p === '/' ? 'daily' : 'weekly', priority: p === '/' ? 1 : 0.7 }));
  const listings = (await allListingSlugs()).map((s) => ({ url: u(`/property-details/${s}`), lastModified: now, changeFrequency: 'daily', priority: 0.6 }));
  const precon = getPrecon().map((p) => ({ url: u(`/featured-pre-construction-details/${p.slug}`), lastModified: now, priority: 0.6 }));
  const people = getTeam().map((m) => ({ url: u(`/profile/${m.slug}`), lastModified: now, priority: 0.5 }));
  const blog = getPosts().map((p) => ({ url: u(`/blog/${p.slug}`), lastModified: now, priority: 0.6 }));
  return [...fixed, ...listings, ...precon, ...people, ...blog];
}
