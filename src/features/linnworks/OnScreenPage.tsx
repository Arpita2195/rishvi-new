import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { routes } from '@/shared/config/routes'
import { CardGrid } from './components/CardGrid'
import { CategoryHero } from './components/CategoryHero'
import { OnScreenScene } from './drawings/heroes/OnScreenScene'
import { CategoryFaq } from './components/Questions'
import { ScriptsAbout } from './components/ScriptsAbout'
import { ButtonScene } from './drawings/hubScenes'
import { onScreenCards, onScreenHub } from './data/onScreen'

/** The On Screen Automation sections, in page order. */
export function OnScreenPage() {
  return (
    <>
      <Banner title="On Screen Automation" trail={[{ label: 'Linnworks', href: routes.linnworks }]} />
      <CategoryHero content={onScreenHub.intro} drawing={<OnScreenScene />} />
      <CardGrid content={onScreenHub.apps} cards={onScreenCards} />
      <ScriptsAbout drawing={<ButtonScene />} about={onScreenHub.about} strengths={onScreenHub.strengths} />
      <CategoryFaq content={onScreenHub.faq} questions={onScreenHub.questions} />
      <Cta heading="Which Clicks Would You Like to Save?" />
    </>
  )
}
