import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { RelatedPages } from '@/shared/components/sections/RelatedPages'
import { routes } from '@/shared/config/routes'
import { CardGrid } from './components/CardGrid'
import { CategoryHero } from './components/CategoryHero'
import { ScriptsScene } from './drawings/heroes/ScriptsScene'
import { CategoryFaq } from './components/Questions'
import { ScriptsAbout } from './components/ScriptsAbout'
import { InsightScene } from './drawings/hubScenes'
import { customScripts, scriptCards } from './data/customScripts'

/** The Custom Scripts sections, in page order. */
export function CustomScriptsPage() {
  return (
    <>
      <Banner title="Custom Scripts" trail={[{ label: 'Linnworks', href: routes.linnworks }]} />
      <CategoryHero content={customScripts.intro} drawing={<ScriptsScene />} />
      <CardGrid content={customScripts.apps} cards={scriptCards} />
      <ScriptsAbout
        drawing={<InsightScene />} about={{ ...customScripts.about, paragraphs: [customScripts.about.text] }}
        strengths={customScripts.strengths}
      />
      <CategoryFaq content={customScripts.faq} questions={customScripts.questions} />
      <RelatedPages of={routes.customScripts} />
      <Cta heading="Tell Us Which Linnworks Report You Need" />
    </>
  )
}
