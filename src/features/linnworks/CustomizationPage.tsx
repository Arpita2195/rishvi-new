import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { routes } from '@/shared/config/routes'
import { CardGrid } from './components/CardGrid'
import { CategoryHero } from './components/CategoryHero'
import { AppsScene } from './components/CategoryHero/AppsScene'
import { CategoryFaq } from './components/Questions'
import { ScriptsAbout } from './components/ScriptsAbout'
import { customizationCards, customizationHub } from './data/customizationApps'

/** The Customization Apps sections, in page order. */
export function CustomizationPage() {
  return (
    <>
      <Banner title="Customization Apps" parents={[{ label: 'Linnworks', href: routes.linnworks }]} />
      <CategoryHero content={customizationHub.intro} drawing={<AppsScene />} />
      <CardGrid content={customizationHub.apps} cards={customizationCards} icon="frame" />
      <ScriptsAbout about={customizationHub.about} strengths={customizationHub.strengths} />
      <CategoryFaq content={customizationHub.faq} questions={customizationHub.questions} prefix="" />
      <Cta />
    </>
  )
}
