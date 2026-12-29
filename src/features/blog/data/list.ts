import { getPosts, postCard } from '@/shared/lib/content'
import type { NewsItem } from '@/shared/components/sections/News'

export const title = 'Blogs'

export const intro = {
  kicker: 'Our Latest Update',
  heading: 'Read Our Latest News',
  lead: 'Stay updated with the latest news and insights from our industry and beyond.',
}

export const hero = {
  kicker: 'Insights & Guides',
  lead: 'Practical guides on Linnworks, Odoo, e-invoicing and connecting the systems behind your e-commerce business.',
  topicsLabel: 'Topics',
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
  category: string
}

/** Every article as a card, newest first, and the categories that have one: the one with the newest article comes first. */
export async function getBlogList() {
  const posts: ListedPost[] = (await getPosts()).map(post => ({ ...postCard(post), section: post.section, category: post.category }))
  const newest = (id: string) => posts.findIndex(post => post.section === id)
  const used = categories.filter(category => newest(category.id) >= 0)
  return { posts, categories: used.sort((a, b) => newest(a.id) - newest(b.id)) }
}
