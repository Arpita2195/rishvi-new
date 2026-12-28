import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DocPage } from '@/features/docs'
import { getDoc, getDocs } from '@/shared/lib/content'

interface PageProps {
  params: Promise<{ slug: string }>
}

/** Every other address is a 404. */
export const dynamicParams = false

export async function generateStaticParams() {
  return (await getDocs()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const doc = await getDoc((await params).slug)
  return doc ? { title: doc.seoTitle, description: doc.description } : {}
}

export default async function Page({ params }: PageProps) {
  const doc = await getDoc((await params).slug)
  if (!doc) notFound()
  return <DocPage doc={doc} />
}
