import { News as NewsSection } from '@/shared/components/sections/News'
import { getPosts, postCard } from '@/shared/lib/content'
import { newsIntro } from '../../data/content'

/** The newest articles about Odoo. */
export async function News() {
  const posts = await getPosts('odoo')
  return <NewsSection intro={newsIntro} items={posts.slice(0, 3).map(postCard)} />
}
