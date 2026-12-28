import { site } from '@/shared/config/site'
import type { Post } from '@/shared/lib/content'

/** The article in the form that search engines read. */
export function structuredData({ title, description, image, date, href, category }: Post): string {
  const publisher = { '@type': 'Organization', name: site.name, url: site.url }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    image: `${site.url}${image}.jpg`,
    datePublished: date,
    articleSection: category,
    mainEntityOfPage: site.url + href,
    author: { '@type': 'Organization', name: 'Rishvi', url: site.url },
    publisher,
  }).replaceAll('<', '\\u003c')
}
