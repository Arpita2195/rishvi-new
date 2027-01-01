import { BlogPage } from '@/features/blog'
import { blogMetadata } from './metadata'

export const metadata = blogMetadata()

export default function Page() {
  return <BlogPage />
}
