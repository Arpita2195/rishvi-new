import type { ReactNode } from 'react'
import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { Stats } from '@/shared/components/sections/Stats'
import type { Stat } from '@/shared/config/stats'
import { routes } from '@/shared/config/routes'
import { Comparison } from './components/Comparison'
import { FeatureCards } from './components/FeatureCards'
import { GuideIntro } from './components/GuideIntro'
import { PointList } from './components/PointList'
import { CategoryFaq } from './components/Questions'
import { Topics } from './components/Topics'
import { agent, hai, mcp } from './data/ai'

interface FrameProps {
  page: typeof hai | typeof agent | typeof mcp
  facts: Stat[]
  /** The sections between the numbers and the questions. */
  children: ReactNode
}

/** What the three AI pages share: the top, the numbers, the questions and how to get in touch. */
function AiPage({ page, facts, children }: FrameProps) {
  const { intro } = page

  return (
    <>
      <Banner title={page.name} parents={[{ label: 'Linnworks', href: routes.linnworks }]} />
      <GuideIntro
        kicker={intro.kicker}
        heading={intro.heading}
        intro={intro.paragraphs}
        action={intro.action}
        images={intro.images}
      />
      <Stats items={facts} label="Key Facts" />
      {children}
      <CategoryFaq content={page.faq} questions={page.questions} prefix="" />
      <PointList id="closing-heading" {...page.closing} tinted />
      <Cta />
    </>
  )
}

export function HaiPage() {
  return (
    <AiPage page={hai} facts={hai.facts}>
      <PointList id="problem-heading" {...hai.problem} />
      <FeatureCards id="capabilities-heading" {...hai.capabilities} tinted />
      <PointList id="multi-heading" {...hai.multi} />
    </AiPage>
  )
}

export function AgentPage() {
  const { versus, playbooks, custom } = agent

  return (
    <AiPage page={agent} facts={agent.facts}>
      <PointList
        id="versus-heading"
        kicker={versus.kicker}
        heading={versus.heading}
        lead={[
          versus.lead,
          <>
            <a href={versus.hyperstockHref}>Hyperstock AI</a> {versus.assistant}
          </>,
          versus.shared,
        ]}
        images={versus.images}
      />
      <Comparison columns={versus.columns} rows={versus.rows} />
      <FeatureCards id="playbooks-heading" {...playbooks} tinted />
      <PointList id="custom-heading" {...custom} />
    </AiPage>
  )
}

export function McpPage() {
  return (
    <AiPage page={mcp} facts={mcp.facts}>
      <PointList id="what-heading" {...mcp.what} />
      <Topics id="tools-heading" {...mcp.inventory} tinted />
      <PointList id="api-heading" {...mcp.versus} />
    </AiPage>
  )
}
