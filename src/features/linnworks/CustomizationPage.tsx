import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { routes } from '@/shared/config/routes'
import { CardGrid } from './components/CardGrid'
import { CategoryHero } from './components/CategoryHero'
import { AppsScene } from './drawings/heroes/AppsScene'
import { CategoryFaq } from './components/Questions'
import { ScriptsAbout } from './components/ScriptsAbout'
import { DiscountScene } from './drawings/services'
import { OwnAppScene } from './drawings/hubScenes'
import { customizationCards, customizationHub } from './data/customizationApps'

/** The Customization Apps sections, in page order. */
export function CustomizationPage() {
  return (
    <>
      <Banner title="Customization Apps" trail={[{ label: 'Linnworks', href: routes.linnworks }]} />
      <CategoryHero content={customizationHub.intro} drawing={<AppsScene />} />
      <CardGrid content={customizationHub.apps} cards={customizationCards} drawings={{ [routes.reduceItemsDiscount]: DiscountScene }} />
      <ScriptsAbout drawing={<OwnAppScene />} about={customizationHub.about} strengths={customizationHub.strengths} />
      <CategoryFaq content={customizationHub.faq} questions={customizationHub.questions} />
      <Cta heading="Tell Us Which Function Linnworks Is Missing" />
    </>
  )
}
