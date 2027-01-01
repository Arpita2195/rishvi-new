import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { RelatedPages } from '@/shared/components/sections/RelatedPages'
import { routes } from '@/shared/config/routes'
import { CardGrid } from './components/CardGrid'
import { CategoryHero } from './components/CategoryHero'
import { ChannelsScene } from './drawings/heroes/ChannelsScene'
import { CategoryFaq } from './components/Questions'
import { ScriptsAbout } from './components/ScriptsAbout'
import { OwnWaysScene } from './drawings/hubScenes'
import { channelCards, channelHub } from './data/channels'

/** The Channel Integrations sections, in page order. */
export function ChannelsPage() {
  return (
    <>
      <Banner title="Channel Integrations" trail={[{ label: 'Linnworks', href: routes.linnworks }]} />
      <CategoryHero content={channelHub.intro} drawing={<ChannelsScene />} />
      <CardGrid content={channelHub.apps} cards={channelCards} />
      <ScriptsAbout drawing={<OwnWaysScene />} about={channelHub.about} strengths={channelHub.strengths} />
      <CategoryFaq content={channelHub.faq} questions={channelHub.questions} />
      <RelatedPages of={routes.channelIntegrations} />
      <Cta heading="Connect Your Next Sales Channel to Linnworks" />
    </>
  )
}
