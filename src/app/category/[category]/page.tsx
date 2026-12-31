import { BlogPage, getListPages } from '@/features/blog'

export { generateMetadata } from './metadata'

/** Every other address is a 404. */
export const dynamicParams = false

export async function generateStaticParams() {
  return (await getListPages()).flatMap(({ category, page }) => (category && page === 1 ? [{ category }] : []))
}

export default async function Page({ params }: { params: Promise<{ category: string }> }) {
  return <BlogPage category={(await params).category} />
}
