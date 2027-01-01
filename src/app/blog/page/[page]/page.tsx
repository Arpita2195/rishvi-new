import { BlogPage, getListPages } from '@/features/blog'
import { blogMetadata } from '../../metadata'

/** Every other address is a 404. */
export const dynamicParams = false

export async function generateStaticParams() {
  return (await getListPages()).filter(({ category, page }) => !category && page > 1).map(({ page }) => ({ page: String(page) }))
}

type Props = { params: Promise<{ page: string }> }

export async function generateMetadata({ params }: Props) {
  return blogMetadata(Number((await params).page))
}

export default async function Page({ params }: Props) {
  return <BlogPage page={Number((await params).page)} />
}
