import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { routes } from '@/shared/config/routes'
import { CardGrid } from './components/CardGrid'
import { CategoryHero } from './components/CategoryHero'
import { ShippingScene } from './drawings/heroes/ShippingScene'
import { CategoryFaq } from './components/Questions'
import { ScriptsAbout } from './components/ScriptsAbout'
import { LabelPrintScene } from './drawings/hubScenes'
import { integrationCards, shippingHub } from './data/shipping'

/** The Shipping Integration sections, in page order. */
export function ShippingPage() {
  return (
    <>
      <Banner title="Shipping Integration" trail={[{ label: 'Linnworks', href: routes.linnworks }]} />
      <CategoryHero content={shippingHub.intro} drawing={<ShippingScene />} />
      <CardGrid content={shippingHub.apps} cards={integrationCards} />
      <ScriptsAbout drawing={<LabelPrintScene />} about={shippingHub.about} strengths={shippingHub.strengths} />
      <CategoryFaq content={shippingHub.faq} questions={shippingHub.questions} />
      <Cta heading="Connect Your Courier to Linnworks" />
    </>
  )
}
