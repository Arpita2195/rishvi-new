import type { MetadataRoute } from 'next'
import { getMarketingPage } from '@/features/marketing-pages'
import { builtRoutes } from '@/shared/config/routes'
import { site } from '@/shared/config/site'
import { getDocs, getPosts } from '@/shared/lib/content'

/** Every page, article and documentation page, except pages that name another address as the original. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, docs] = await Promise.all([getPosts(), getDocs()])
  const changed = new Map<string, string | undefined>(builtRoutes.map(path => [path, undefined]))
  posts.forEach(({ href, date }) => changed.set(href, date))
  docs.forEach(({ href, updated }) => changed.set(href, updated))

  return [...changed]
    .filter(([path]) => !getMarketingPage(path.slice(1, -1))?.canonical)
    .map(([path, lastModified]) => ({ url: site.url + path, lastModified }))
}
