import { getPosts, postCard } from '@/shared/lib/content'
import type { NewsItem } from '@/shared/components/sections/News'
import { listPath } from './listPath'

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

const PER_PAGE = 12

/** One tab and one page each; the id is the folder in content/posts/ and the address under /category/. */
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

/** The articles of one list: a category, or without one all but the newest, which is shown at the top of /blog/. */
const listed = (posts: ListedPost[], category?: string) => (category ? posts.filter(post => post.section === category) : posts.slice(1))

/** What one page of a list shows. */
export async function getListPage(category?: string, page = 1) {
  const { posts, categories } = await getBlogList()
  const found = listed(posts, category)
  const tabs = [{ id: undefined, label: 'All' }, ...categories].map(({ id, label }) => ({
    href: listPath(id),
    label,
    count: listed(posts, id).length,
    current: id === category,
  }))

  return {
    posts,
    categories,
    tabs,
    shown: found.slice((page - 1) * PER_PAGE, page * PER_PAGE),
    pages: Math.ceil(found.length / PER_PAGE),
    label: categories.find(({ id }) => id === category)?.label,
  }
}

/** Every page of every list, for the routes and the sitemap. */
export async function getListPages(): Promise<{ category?: string; page: number }[]> {
  const { posts, categories } = await getBlogList()
  return [undefined, ...categories.map(({ id }) => id)].flatMap(category =>
    Array.from({ length: Math.ceil(listed(posts, category).length / PER_PAGE) }, (_, i) => ({ category, page: i + 1 })),
  )
}
