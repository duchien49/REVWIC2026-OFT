import type { NextConfig } from 'next'
import path from 'node:path'

const config: NextConfig = {
  turbopack: { root: path.resolve(__dirname, '../..') },
  serverExternalPackages: ['aedes', 'mqtt'],
  poweredByHeader: false,
  devIndicators: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'",
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
    ]
  },
}

export default config
