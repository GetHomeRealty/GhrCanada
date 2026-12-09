import { siteDefaults as site } from '@/lib/site';

export default function robots() {
  // Staging and preview copies must never be indexed: set SITE_URL to the
  // real domain only on the live server.
  const live = site.url === 'https://gethomerealty.ca';
  return {
    rules: live ? [{ userAgent: '*', allow: '/', disallow: ['/api/', '/admin'] }] : [{ userAgent: '*', disallow: '/' }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
