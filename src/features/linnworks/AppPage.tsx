import type { ComponentType } from 'react'
import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { routes, type RoutePath } from '@/shared/config/routes'
import { ConfigureSteps } from './components/ConfigureSteps'
import { FeatureCards } from './components/FeatureCards'
import { GuideIntro } from './components/GuideIntro'
import { ChannelSyncVisual, OnScreenActionVisual, ShippingFlowVisual } from './components/HeroVisual'
import { Topics } from './components/Topics'
import type { AppPageData, GuideSection } from './linnworks.types'

interface Props {
  page: AppPageData
  /** The category page it belongs to, for the breadcrumbs. */
  category?: { label: string; href: RoutePath }
}

/** The drawn card at the top, for the categories that have one. */
const visuals: Partial<Record<RoutePath, ComponentType<{ page: AppPageData }>>> = {
  [routes.shippingIntegrations]: ShippingFlowVisual,
  [routes.onScreenAutomation]: OnScreenActionVisual,
  [routes.channelIntegrations]: ChannelSyncVisual,
}

/** One app's page: what it does, how it works and how to set it up. */
export function AppPage({ page, category }: Props) {
  const parents = [{ label: 'Linnworks', href: routes.linnworks }, ...(category ? [category] : [])]

  const Visual = category && visuals[category.href]

  return (
    <>
      <Banner title={page.name} parents={parents} />
      <GuideIntro
        kicker={page.kicker}
        heading={page.heading}
        intro={page.intro}
        images={page.images}
        visual={Visual && <Visual page={page} />}
        listLead={page.listLead}
        list={page.list}
      />
      {/* The intro is light, so the sections under it start white and take turns */}
      {page.sections.map((section, i) => (
        <Section key={section.heading} section={section} id={`section-${i + 1}`} tinted={i % 2 === 1} />
      ))}
      <Cta />
    </>
  )
}

function Section({ section, id, tinted }: { section: GuideSection; id: string; tinted: boolean }) {
  const { kicker, heading, lead } = section

  if (section.kind === 'summary') {
    return (
      <RevealSection style={tinted ? { background: 'var(--light)' } : undefined} aria-labelledby={id}>
        <div className="wrap">
          <SectionIntro id={id} heading={heading} lead={lead} centered />
        </div>
      </RevealSection>
    )
  }
  if (section.kind === 'steps') {
    return (
      <ConfigureSteps
        kicker={kicker}
        heading={heading}
        lead={lead}
        steps={section.steps}
        installUrl={section.installUrl}
        plain={!tinted}
      />
    )
  }
  if (section.kind === 'cards') {
    return (
      <FeatureCards
        id={id}
        kicker={kicker}
        heading={heading}
        lead={lead}
        items={section.items}
        image={section.image}
        tinted={tinted}
      />
    )
  }
  return <Topics id={id} kicker={kicker} heading={heading} lead={lead} topics={section.topics} tinted={tinted} />
}
