import { News as NewsSection } from '@/shared/components/sections/News'
import { news, newsIntro } from '../../data/content'

export function News() {
  return <NewsSection intro={newsIntro} items={news} />
}
