import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { RelatedPages } from '@/shared/components/sections/RelatedPages'
import { routes } from '@/shared/config/routes'
import { CardGrid } from './components/CardGrid'
import { CategoryHero } from './components/CategoryHero'
import { MacrosScene } from './drawings/heroes/MacrosScene'
import { MacroTypes } from './components/MacroTypes'
import { CategoryFaq } from './components/Questions'
import { WatchVideo } from './components/WatchVideo'
import { apps, faq, macroCards, macrosIntro, questions } from './data/content'

/** The Macros sections, in page order. */
export function MacrosPage() {
  return (
    <>
      <Banner title="Macros" trail={[{ label: 'Linnworks', href: routes.linnworks }]} />
      <CategoryHero content={macrosIntro} drawing={<MacrosScene />} />
      <CardGrid content={apps} cards={macroCards} />
      <MacroTypes />
      <CategoryFaq content={faq} questions={questions} />
      <WatchVideo />
      <RelatedPages of={routes.macros} />
      <Cta heading="Tell Us Which Step Takes Too Long" />
    </>
  )
}
