import { routes } from '@/shared/config/routes'
import { site } from '@/shared/config/site'
import type { Doc } from '@/shared/lib/content'
import { jsonLd } from '@/shared/lib/jsonLd'
import { categoryPages } from './data/content'

/** The breadcrumb in the form that search engines read. Only places with a page of their own are in it. */
export function structuredData({ title, category, href }: Doc): string {
  const categoryPage = categoryPages[category]
  const places = [
    { name: 'Home', path: routes.home },
    ...(categoryPage ? [{ name: category, path: categoryPage }] : []),
    { name: title, path: href },
  ]
  return jsonLd({
    '@type': 'BreadcrumbList',
    itemListElement: places.map(({ name, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: site.url + path,
    })),
  })
}
