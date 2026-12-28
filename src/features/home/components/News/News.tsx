import { News as NewsSection } from '@/shared/components/sections/News'
import { getPosts, postCard } from '@/shared/lib/content'
import { newsIntro } from '../../data/news'

/** The three newest articles. */
export async function News() {
  const posts = await getPosts()
  return <NewsSection intro={newsIntro} items={posts.slice(0, 3).map(postCard)} />
}
