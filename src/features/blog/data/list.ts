import { getPosts, postCard } from '@/shared/lib/content'
import type { NewsItem } from '@/shared/components/sections/News'

export const title = 'Blogs'

export const intro = {
  kicker: 'Our Latest Update',
  heading: 'Read Our Latest News',
  lead: 'Stay updated with the latest news and insights from our industry and beyond.',
}

/** One tab each; the id is the folder in content/posts/. */
const categories = [
  { id: 'odoo', label: 'Odoo' },
  { id: 'uae-e-invoicing', label: 'UAE E-Invoicing' },
  { id: 'ecommerce-system-integrations', label: 'Ecommerce & System Integrations' },
  { id: 'odoo-vs-xero', label: 'Odoo vs Xero' },
  { id: 'uk-e-invoicing', label: 'UK E-Invoicing' },
  { id: 'linnworks', label: 'Linnworks' },
  { id: 'linnacademy', label: 'Linnacademy' },
]

export interface ListedPost extends NewsItem {
  section: string
}

/** Every article as a card, newest first, and the categories: the one with the newest article comes first. */
export async function getBlogList() {
  const posts: ListedPost[] = (await getPosts()).map(post => ({ ...postCard(post), section: post.section }))
  const newest = (id: string) => posts.findIndex(post => post.section === id)
  return { posts, categories: [...categories].sort((a, b) => newest(a.id) - newest(b.id)) }
}
