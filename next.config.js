/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/webp'],
  },
  async redirects() {
    return [
      // /insights has no page yet; send visitors home until it does.
      // Temporary (307) so it can be reused later without browsers caching it.
      { source: '/insights', destination: '/', permanent: false },
      { source: '/insights/:path*', destination: '/', permanent: false },
    ];
  },
}

module.exports = nextConfig
