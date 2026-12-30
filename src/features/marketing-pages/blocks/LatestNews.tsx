import { News } from '@/shared/components/sections/News'
import { getPosts, postCard } from '@/shared/lib/content'
import type { NewsBlock } from '../marketing-pages.types'

export async function LatestNews({ intro, from, all }: NewsBlock) {
  const items = typeof from === 'string' ? (await getPosts(from)).slice(0, all ? undefined : 3).map(postCard) : from
  return <News intro={intro} items={items} />
}
