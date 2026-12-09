/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Admin forms send photos (resized in the browser first); allow up to 20 MB per save.
  experimental: { serverActions: { bodySizeLimit: '100mb' } },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    }, {
      // The admin is private: never indexed, never cached.
      source: '/admin/:path*',
      headers: [
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        { key: 'Cache-Control', value: 'no-store' },
      ],
    }, {
      // Pictures and the hero video: browsers keep them for a day, then refresh in the background.
      // (File names are not versioned, so a replaced picture shows up within a day.)
      source: '/images/:path*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
    }];
  },
};
export default nextConfig;
