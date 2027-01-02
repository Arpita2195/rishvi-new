import createMDX from '@next/mdx'
import type { NextConfig } from 'next'
import { redirects } from './src/shared/config/redirects'

const nextConfig: NextConfig = {
  // Hide the X-Powered-By: Next.js response header
  poweredByHeader: false,
  // Keep the WordPress-style URLs, for example /about-us/
  trailingSlash: true,
  // Handled in src/proxy.ts so slashless legacy WordPress URLs redirect in 1 hop instead of 2
  skipTrailingSlashRedirect: true,
  redirects: () => redirects,
  // The Vercel addresses are copies: only rishvi.co.uk belongs in search engines
  headers: () => [
    {
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    },
    {
      source: '/:path*',
      has: [{ type: 'host', value: '(?:.*\\.)?vercel\\.app' }],
      headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
    },
  ],
}

const withMDX = createMDX({
  options: {
    // By name, because Turbopack cannot take functions here
    remarkPlugins: ['remark-frontmatter', 'remark-mdx-frontmatter'],
  },
})

export default withMDX(nextConfig)
