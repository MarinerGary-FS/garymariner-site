import type { NextConfig } from 'next'

// Baseline protections. Script sources are left open because Next.js inlines its
// bootstrap scripts and Cal.com injects its own; these rules stop framing,
// plugin content, base-tag hijacking and off-site form posts.
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
  },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  async redirects() {
    return [
      {
        source: '/about',
        destination: 'https://www.marinernexus.com/about',
        permanent: false,
      },
      {
        source: '/services',
        destination: 'https://www.marinernexus.com/services',
        permanent: false,
      },
      {
        source: '/services/:path*',
        destination: 'https://www.marinernexus.com/services',
        permanent: false,
      },
      {
        source: '/case-studies',
        destination: 'https://www.marinernexus.com/case-studies',
        permanent: false,
      },
      {
        source: '/case-studies/:path*',
        destination: 'https://www.marinernexus.com/case-studies',
        permanent: false,
      },
    ]
  },
}

export default nextConfig
