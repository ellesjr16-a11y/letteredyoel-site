/** @type {import('next').NextConfig} */
const old = {
  '/index.html': '/',
  '/founder.html': '/founder',
  '/business.html': '/business',
  '/academic.html': '/academic',
  '/creative.html': '/creative',
  '/writing.html': '/writing',
  '/poems.html': '/poems',
  '/studio.html': '/studio',
  '/prologue.html': '/writing/prologue',
  '/colonisers-retina.html': '/writing/the-colonisers-retina',
  '/next-room-portfolio.html': '/work/next-room',
};
const nextConfig = {
  async rewrites() {
    return [{ source: '/admin', destination: '/admin/index.html' }];
  },
  async headers() {
    return [{ source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] }];
  },
  async redirects() {
    return Object.entries(old).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};
export default nextConfig;
