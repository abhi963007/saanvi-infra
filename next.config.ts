import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // Link now matches the project name shown on the page. Temporary until the client confirms that name.
      { source: '/property/saanvi-the-niravana', destination: '/category/upcoming', permanent: false },
      { source: '/property/saanvi-bandlaguda-enclave', destination: '/category/upcoming', permanent: false },
      // Page withdrawn until its TG-RERA number is issued, so the redirect is temporary.
      { source: '/property/saanvi-manchirevula-upcoming', destination: '/category/upcoming', permanent: false },
      { source: '/blogs/fourteen-years-twenty-plus-delivered-projects', destination: '/blogs/fourteen-years-thirteen-delivered-projects', permanent: true },
      { source: '/insights/fourteen-years-twenty-plus-delivered-projects', destination: '/blogs/fourteen-years-thirteen-delivered-projects', permanent: true },
      { source: '/blogs/thirteen-years-fifteen-delivered-landmarks', destination: '/blogs/fourteen-years-thirteen-delivered-projects', permanent: true },
      { source: '/insights/thirteen-years-fifteen-delivered-landmarks', destination: '/blogs/fourteen-years-thirteen-delivered-projects', permanent: true },
      { source: '/blogs/fourteen-years-twelve-delivered-projects', destination: '/blogs/fourteen-years-thirteen-delivered-projects', permanent: true },
      { source: '/insights/fourteen-years-twelve-delivered-projects', destination: '/blogs/fourteen-years-thirteen-delivered-projects', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // Keep the Vercel preview / staging domain out of search results.
        source: '/:path*',
        has: [{ type: 'host', value: '(?<host>.*)\\.vercel\\.app' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        // Page-hero clips: cache for a week so repeat visits don't re-download them.
        source: '/video/:file(.*-hero\\.mp4)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' },
        ],
      },
    ];
  },
};

export default nextConfig;
