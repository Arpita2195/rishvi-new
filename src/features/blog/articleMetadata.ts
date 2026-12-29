import type { Metadata } from 'next'
import { site } from '@/shared/config/site'
import type { Post } from '@/shared/lib/content'

/** Title, description and sharing picture of an article, for the routes that show one. */
export function articleMetadata(post: Post): Metadata {
  const images = post.image ? [{ url: `${post.image}.jpg`, width: 1200, height: 675, alt: post.title }] : undefined

  return {
    title: post.seoTitle,
    description: post.description,
    // Replaces the one in the layout, so the general values are here again
    openGraph: {
      type: 'article',
      siteName: site.name,
      locale: 'en_GB',
      url: './',
      publishedTime: post.date,
      section: post.category,
      images,
    },
    twitter: { card: 'summary_large_image', images },
  }
}
