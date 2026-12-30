import type { MetadataRoute } from 'next'
import { site } from '@/shared/config/site'

/** Copies of the site, like the Vercel address, are kept out of search engines by a header in next.config.ts. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${site.url}/sitemap.xml` }
}
