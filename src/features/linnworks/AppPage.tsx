import type { ComponentType, ReactNode } from 'react'
import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { RelatedPages } from '@/shared/components/sections/RelatedPages'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { routes, type RoutePath } from '@/shared/config/routes'
import { ConfigureSteps } from './components/ConfigureSteps'
import { FeatureCards } from './components/FeatureCards'
import { GuideIntro } from './components/GuideIntro'
import { ChannelSyncVisual, OnScreenActionVisual, ShippingFlowVisual } from './components/HeroVisual'
import { Topics } from './components/Topics'
import { appDrawings } from './drawings/appPages'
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

const hasPicture = (section: GuideSection) => section.kind === 'cards' && Boolean(section.illustrated)

/** One app's page: what it does, how it works and how to set it up. */
export function AppPage({ page, category }: Props) {
  const parents = [{ label: 'Linnworks', href: routes.linnworks }, ...(category ? [category] : [])]

  const own = appDrawings[page.slug]
  const Visual = category && visuals[category.href]

  return (
    <>
      <Banner title={page.name} trail={parents} />
      <GuideIntro
        kicker={page.kicker}
        heading={page.heading}
        intro={page.intro}
        visual={own?.top ?? (Visual && <Visual page={page} />)}
        listLead={page.listLead}
        list={page.list}
      />
      {/* The intro is light, so the sections under it start white and take turns */}
      {page.sections.map((section, i) => (
        <Section key={section.heading} section={section} id={`section-${i + 1}`} tinted={i % 2 === 1} drawing={hasPicture(section) ? own?.benefits : undefined} />
      ))}
      <RelatedPages of={`/linnworks/${page.slug}/`} />
      <Cta heading={`Ask Us About ${page.name}`} />
    </>
  )
}

function Section({ section, id, tinted, drawing }: { section: GuideSection; id: string; tinted: boolean; drawing?: ReactNode }) {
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
        drawing={drawing}
        tinted={tinted}
      />
    )
  }
  return <Topics id={id} kicker={kicker} heading={heading} lead={lead} topics={section.topics} tinted={tinted} />
}
