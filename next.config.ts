import createMDX from '@next/mdx'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Keep the WordPress-style URLs, for example /about-us/
  trailingSlash: true,
}

const withMDX = createMDX({
  options: {
    // By name, because Turbopack cannot take functions here
    remarkPlugins: ['remark-frontmatter', 'remark-mdx-frontmatter'],
  },
})

export default withMDX(nextConfig)
