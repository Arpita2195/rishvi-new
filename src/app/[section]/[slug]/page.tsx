import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticlePage } from '@/features/blog'
import { site } from '@/shared/config/site'
import { getPost, getPosts } from '@/shared/lib/content'

interface PageProps {
  params: Promise<{ section: string; slug: string }>
}

/** Every other address is a 404. */
export const dynamicParams = false

export async function generateStaticParams() {
  return (await getPosts()).map(({ section, slug }) => ({ section, slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { section, slug } = await params
  const post = await getPost(section, slug)
  if (!post) return {}
  const images = [{ url: `${post.image}.jpg`, width: 1200, height: 675, alt: post.title }]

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

export default async function Page({ params }: PageProps) {
  const { section, slug } = await params
  const post = await getPost(section, slug)
  if (!post) notFound()
  return <ArticlePage post={post} />
}
