import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { RelatedPages } from '@/shared/components/sections/RelatedPages'
import { routes } from '@/shared/config/routes'
import { ConfigureSteps } from './components/ConfigureSteps'
import { FeatureCards } from './components/FeatureCards'
import { GuideIntro } from './components/GuideIntro'
import { MacroFlowVisual } from './components/HeroVisual'
import { appDrawings } from './drawings/appPages'
import type { MacroPageData } from './linnworks.types'

const macroParents = [
  { label: 'Linnworks', href: routes.linnworks },
  { label: 'Macros', href: routes.macros },
]

interface Props {
  page: MacroPageData
  /** The breadcrumbs, for a macro that is not listed under Macros. */
  parents?: typeof macroParents
}

/** One macro's page: a setup guide, or what the macro does and why it helps. */
export function MacroPage({ page, parents = macroParents }: Props) {
  const own = appDrawings[page.slug]

  return (
    <>
      <Banner title={page.name} trail={parents} />
      <GuideIntro
        kicker={page.layout === 'guide' ? (page.code ?? `Start Using ${page.name}`) : page.name}
        heading={page.heading}
        intro={page.intro}
        visual={own?.top ?? <MacroFlowVisual page={page} />}
        listLead="There are three steps you need to complete to start using the macro:"
        list={page.layout === 'guide' ? page.setup : undefined}
        installUrl={page.installUrl}
      />
      {page.layout === 'guide' ? (
        <>
          <FeatureCards
            id="functionality-heading"
            kicker="Functionality"
            heading="Our Powerful Functionality"
            lead={page.featuresLead}
            items={page.features}
            icons
          />
          <ConfigureSteps
            kicker="Setup Guide"
            heading="Configure the macro"
            lead={page.configureLead}
            steps={page.steps}
            installUrl={page.installUrl}
          />
          <FeatureCards id="usage-heading" kicker="Usage" heading="Usage of App" items={page.usage} />
        </>
      ) : (
        <>
          <FeatureCards
            id="functionality-heading"
            kicker="Key Functionalities"
            heading={page.featuresHeading}
            items={page.features}
          />
          <FeatureCards
            id="benefits-heading"
            kicker="Benefits"
            heading={page.benefitsHeading}
            items={page.benefits}
            drawing={own?.benefits}
            tinted
          />
        </>
      )}
      <RelatedPages of={`/linnworks/${page.slug}/`} />
      <Cta heading="Need Help Setting Up This Macro?" />
    </>
  )
}
