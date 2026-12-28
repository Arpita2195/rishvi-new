import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getMarketingPage, marketingPageSlugs, PageRenderer } from '@/features/marketing-pages'

interface PageProps {
  params: Promise<{ section: string }>
}

/** Every other address is a 404. */
export const dynamicParams = false

export function generateStaticParams() {
  return marketingPageSlugs.map(section => ({ section }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = getMarketingPage((await params).section)
  if (!page) return {}
  const { seoTitle, description, canonical } = page
  return { title: seoTitle, description, ...(canonical && { alternates: { canonical } }) }
}

export default async function Page({ params }: PageProps) {
  const page = getMarketingPage((await params).section)
  if (!page) notFound()
  return <PageRenderer page={page} />
}
