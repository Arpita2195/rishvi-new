import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { RelatedPages } from '@/shared/components/sections/RelatedPages'
import { Stats } from '@/shared/components/sections/Stats'
import { auditRequestHref } from '@/shared/config/auditTopics'
import { AuditRequest } from './components/AuditRequest'
import { ConfigureSteps } from './components/ConfigureSteps'
import { FeatureCards } from './components/FeatureCards'
import { GuideIntro } from './components/GuideIntro'
import { PointList } from './components/PointList'
import { serviceShared, type ServicePageData } from './data/services'
import { servicePageDrawings } from './drawings/servicePages'

/** One Linnworks service: how an engagement runs, what it fixes and how to ask for a review. */
export function ServicePage({ page }: { page: ServicePageData }) {
  const { action, badges, outcomesLead, note, request } = serviceShared
  const unsure = page.unsure
  const drawings = servicePageDrawings[page.path]

  return (
    <>
      <Banner title={page.name} />
      <GuideIntro
        kicker={page.name}
        heading={page.heading}
        intro={page.intro}
        action={action}
        badges={badges}
        visual={drawings?.top}
      />
      <ConfigureSteps heading="What a Typical Engagement Looks Like" steps={page.steps} plain />
      <FeatureCards
        id="examples-heading"
        heading="Practical Examples"
        lead={page.examplesLead}
        items={page.examples}
        action={{ label: 'Request My Free Audit', href: auditRequestHref }}
        tinted
      />
      <Stats />
      <FeatureCards
        id="outcomes-heading"
        kicker="Typical Outcomes"
        heading={page.outcomesHeading}
        lead={outcomesLead}
        items={page.outcomes}
        drawing={drawings?.outcomes}
      />
      <PointList
        id="unsure-heading"
        kicker="Why Us"
        heading={unsure.heading}
        lead={[unsure.text]}
        action={{ label: 'Book Your Free Efficiency Review', href: auditRequestHref }}
        drawing={drawings?.unsure}
      />
      <AuditRequest
        heading={request.heading}
        drawing={drawings?.team}
        note={note}
      />
      <RelatedPages of={page.path} />
      <Cta heading={page.ctaHeading} />
    </>
  )
}
