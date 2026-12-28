import { News as NewsSection } from '@/shared/components/sections/News'
import { news, newsIntro } from '../../data/news'
import { ThumbIllustration } from './ThumbIllustration'

export function News() {
  return (
    <NewsSection
      intro={newsIntro}
      items={news}
      art={news.map(({ href }, i) => (
        <ThumbIllustration key={href} index={i} />
      ))}
    />
  )
}
