import type { NextConfig } from 'next'
const config: NextConfig = {
  adapterPath: require.resolve('./scripts/static-pages.mjs'),
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/art/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
        ],
      },
    ]
  },
}
export default config
