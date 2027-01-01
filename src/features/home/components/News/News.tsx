import { News as NewsSection } from '@/shared/components/sections/News'
import { getPosts, postCard } from '@/shared/lib/content'
import { newsIntro, newsTopics } from '../../data/news'

/** The newest article of each topic, newest first. */
export async function News() {
  const posts = await getPosts()
  const newest = newsTopics.map(sections => posts.find(({ section }) => sections.includes(section)))
  return <NewsSection intro={newsIntro} items={posts.filter(post => newest.includes(post)).map(postCard)} />
}
