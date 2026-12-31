import type { MetadataRoute } from 'next'
import { getListPages, listPath } from '@/features/blog'
import { getMarketingPage } from '@/features/marketing-pages'
import { builtRoutes, routes } from '@/shared/config/routes'
import { site } from '@/shared/config/site'
import { getDocs, getPosts } from '@/shared/lib/content'

/** Pages of our apps, which their route files keep out of search engines. */
const unlisted: readonly string[] = [
  routes.habitflowPrivacyPolicy,
  routes.habitflowTermsOfUse,
  routes.expenseTrackerPrivacyPolicy,
  routes.expenseTrackerTermsConditions,
  routes.tracbluPrivacyPolicy,
]

/** Every page, article and documentation page, except unlisted ones and those that name another address as the original. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, docs, lists] = await Promise.all([getPosts(), getDocs(), getListPages()])
  const changed = new Map<string, string | undefined>(builtRoutes.map(path => [path, undefined]))
  posts.forEach(({ href, date }) => changed.set(href, date))
  docs.forEach(({ href, updated }) => changed.set(href, updated))
  // The category pages; the later pages of a list are reached through their links
  lists.filter(({ category, page }) => category && page === 1).forEach(({ category }) => changed.set(listPath(category), undefined))

  return [...changed]
    .filter(([path]) => !unlisted.includes(path) && !getMarketingPage(path.slice(1, -1))?.canonical)
    .map(([path, lastModified]) => ({ url: site.url + path, lastModified }))
}
