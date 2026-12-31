import { BlogPage, getListPages } from '@/features/blog'

export { generateMetadata } from '../../metadata'

/** Every other address is a 404. */
export const dynamicParams = false

export async function generateStaticParams() {
  return (await getListPages()).flatMap(({ category, page }) => (category && page > 1 ? [{ category, page: String(page) }] : []))
}

export default async function Page({ params }: { params: Promise<{ category: string; page: string }> }) {
  const { category, page } = await params
  return <BlogPage category={category} page={Number(page)} />
}
