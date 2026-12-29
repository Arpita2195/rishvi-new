import { site } from '@/shared/config/site'
import { jsonLd } from '@/shared/lib/jsonLd'
import type { Post } from '@/shared/lib/content'

/** The article in the form that search engines read. */
export function structuredData({ title, description, image, date, href, category }: Post): string {
  const publisher = { '@type': 'Organization', name: site.name, url: site.url }

  return jsonLd({
    '@type': 'BlogPosting',
    headline: title,
    description,
    image: image && `${site.url}${image}.jpg`,
    datePublished: date,
    articleSection: category,
    mainEntityOfPage: site.url + href,
    author: { '@type': 'Organization', name: 'Rishvi', url: site.url },
    publisher,
  })
}
