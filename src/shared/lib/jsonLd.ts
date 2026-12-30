import { routes } from '@/shared/config/routes'
import { site } from '@/shared/config/site'

/** Structured data for search engines, safe to put in a script element. */
export function jsonLd(data: Record<string, unknown>): string {
  return JSON.stringify({ '@context': 'https://schema.org', ...data }).replaceAll('<', '\\u003c')
}

/** The company as every page shows it: name, logo, contact details and profiles. Other data points to it with this id. */
export const organization = {
  '@type': 'Organization',
  '@id': `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/logo.svg`,
  email: site.email,
  telephone: site.whatsapp.label,
  sameAs: site.socials.map(({ href }) => href),
}

/** The breadcrumb after Home. Only places with a page of their own are in it; the last one is the page itself. */
export function breadcrumbList(places: readonly { label: string; href?: string }[]): string {
  const linked = [{ label: 'Home', href: routes.home }, ...places].filter((place, i, all) => place.href || i === all.length - 1)
  return jsonLd({
    '@type': 'BreadcrumbList',
    itemListElement: linked.map(({ label, href }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: label,
      item: href && new URL(href, site.url).href,
    })),
  })
}
