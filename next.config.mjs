/** @type {import('next').NextConfig} */
const to = (a) => ({ destination: '/' + (a ? '#' + a : ''), permanent: true });
const nextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  async headers() {
    // Static photos and videos: cache for a year (give a changed file a new name).
    const year = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
    return [
      { source: '/images/:path*', headers: year },
      { source: '/media/:path*', headers: year },
    ];
  },
  async redirects() {
    return [
      ['/about-us', 'about'], ['/gallery', 'about'],
      ['/accommodation', 'stay'], ['/surf-camp', 'stay'],
      ['/restaurant-bar', 'beach-club'], ['/whats-on', 'beach-club'],
      ['/wellness', 'island-fit'],
      ['/activities', 'surf'], ['/getting-here', 'surf'],
      ['/contact-us', 'contact'], ['/faqs', 'contact'], ['/deals-packages', 'contact'],
      ['/home', ''], ['/blog-page', ''], ['/thank-you', ''],
    ].map(([s, a]) => ({ source: s, ...to(a) }));
  },
};
export default nextConfig;
