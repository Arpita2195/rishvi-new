import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { routes } from '@/shared/config/routes'
import { CardGrid } from './components/CardGrid'
import { CategoryHero } from './components/CategoryHero'
import { ChannelScene } from './components/CategoryHero/ChannelScene'
import { CategoryFaq } from './components/Questions'
import { ScriptsAbout } from './components/ScriptsAbout'
import { channelCards, channelHub } from './data/channels'

/** The Channel Integrations sections, in page order. */
export function ChannelsPage() {
  return (
    <>
      <Banner title="Channel Integrations" parents={[{ label: 'Linnworks', href: routes.linnworks }]} />
      <CategoryHero content={channelHub.intro} drawing={<ChannelScene />} />
      <CardGrid content={channelHub.apps} cards={channelCards} icon="frame" />
      <ScriptsAbout about={channelHub.about} strengths={channelHub.strengths} />
      <CategoryFaq content={channelHub.faq} questions={channelHub.questions} prefix="" />
      <Cta />
    </>
  )
}
