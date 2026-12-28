import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { Stats } from '@/shared/components/sections/Stats'
import { pageHref, routes } from '@/shared/config/routes'
import { AuditRequest } from './components/AuditRequest'
import { Comparison } from './components/Comparison'
import { FeatureCards } from './components/FeatureCards'
import { GuideIntro } from './components/GuideIntro'
import { PointList } from './components/PointList'
import { CategoryFaq } from './components/Questions'
import { audit } from './data/audit'

/** The free Linnworks audit: what is wrong, what is checked, and how to ask for it. */
export function AuditPage() {
  const { intro, problems, review, services, why, comparison, request } = audit

  return (
    <>
      <Banner title="Linnworks Efficiency Audit" />
      <GuideIntro
        kicker={intro.kicker}
        heading={intro.heading}
        intro={[
          <>
            Rishvi Ltd helps <a href={pageHref(routes.linnworks)}>Linnworks</a> {intro.text}
          </>,
        ]}
        action={intro.action}
        badges={intro.badges}
        images={intro.images}
      />
      <PointList id="problems-heading" {...problems} />
      <FeatureCards id="review-heading" {...review} tinted />
      <Stats />
      <FeatureCards id="services-heading" {...services} icons />
      <PointList id="why-heading" {...why} tinted />
      <Comparison
        heading={comparison.heading}
        columns={['Before Optimisation', 'After Optimisation']}
        rows={comparison.rows.map(({ before, after }) => [before, after])}
      />
      <CategoryFaq content={audit.faq} questions={audit.questions} prefix="" tinted />
      <AuditRequest heading={request.heading} topics={request.topics} image={request.image} note={audit.note} />
      <Cta />
    </>
  )
}
