import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { articleMetadata, ArticlePage } from '@/features/blog'
import { getPost, getPosts } from '@/shared/lib/content'

interface PageProps {
  params: Promise<{ section: string; slug: string }>
}

/** Every other address is a 404. */
export const dynamicParams = false

export async function generateStaticParams() {
  // The Linnworks articles are shown by app/linnworks/[slug], which owns every address under /linnworks/
  return (await getPosts())
    .filter(({ section }) => section !== 'linnworks')
    .map(({ section, slug }) => ({ section, slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { section, slug } = await params
  const post = await getPost(section, slug)
  if (!post) return {}
  return articleMetadata(post)
}

export default async function Page({ params }: PageProps) {
  const { section, slug } = await params
  const post = await getPost(section, slug)
  if (!post) notFound()
  return <ArticlePage post={post} />
}
