import { News as NewsSection } from '@/shared/components/sections/News'
import { news, newsIntro } from '../../data/content'
import { Analytics, Funnel, Making } from './thumbnails'

export function News() {
  return (
    <NewsSection
      intro={newsIntro}
      items={news}
      art={[<Making key="making" />, <Funnel key="funnel" />, <Analytics key="analytics" />]}
    />
  )
}
