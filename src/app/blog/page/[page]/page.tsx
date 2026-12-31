import { BlogPage, getListPages } from '@/features/blog'
import { blogMetadata } from '../../metadata'

/** Every other address is a 404. */
export const dynamicParams = false

export async function generateStaticParams() {
  return (await getListPages()).filter(({ category, page }) => !category && page > 1).map(({ page }) => ({ page: String(page) }))
}

export const metadata = blogMetadata

export default async function Page({ params }: { params: Promise<{ page: string }> }) {
  return <BlogPage page={Number((await params).page)} />
}
