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
import { AgentScene, AskScene, CustomAgentScene, GuardedScene, JoinedScene, OneCallScene, QuestionsScene, ToolsScene, VersusScene } from './drawings/ai'
import { TeamScene } from './drawings/team'

interface FrameProps {
  page: typeof hai | typeof agent | typeof mcp
  facts: Stat[]
  /** The drawings at the top and beside how to get in touch. */
  top: ReactNode
  closing: ReactNode
  /** The sections between the numbers and the questions. */
  children: ReactNode
}

/** What the three AI pages share: the top, the numbers, the questions and how to get in touch. */
function AiPage({ page, facts, top, closing, children }: FrameProps) {
  const { intro } = page

  return (
    <>
      <Banner title={page.name} trail={[{ label: 'Linnworks', href: routes.linnworks }]} />
      <GuideIntro
        kicker={intro.kicker}
        heading={intro.heading}
        intro={intro.paragraphs}
        action={intro.action}
        visual={top}
      />
      <Stats items={facts} label="Key Facts" />
      {children}
      <CategoryFaq content={page.faq} questions={page.questions} />
      <PointList id="closing-heading" {...page.closing} drawing={closing} tinted />
      <Cta heading="Ask Us How AI Can Help in Linnworks" />
    </>
  )
}

export function HaiPage() {
  return (
    <AiPage page={hai} facts={hai.facts} top={<AskScene />} closing={<TeamScene page="hai" />}>
      <PointList id="problem-heading" {...hai.problem} drawing={<QuestionsScene />} />
      <FeatureCards id="capabilities-heading" {...hai.capabilities} tinted />
      <PointList id="multi-heading" {...hai.multi} drawing={<JoinedScene />} />
    </AiPage>
  )
}

export function AgentPage() {
  const { versus, playbooks, custom } = agent

  return (
    <AiPage page={agent} facts={agent.facts} top={<AgentScene />} closing={<TeamScene page="agent" />}>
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
        drawing={<VersusScene />}
      />
      <Comparison columns={versus.columns} rows={versus.rows} />
      <FeatureCards id="playbooks-heading" {...playbooks} tinted />
      <PointList id="custom-heading" {...custom} drawing={<CustomAgentScene />} />
    </AiPage>
  )
}

export function McpPage() {
  return (
    <AiPage page={mcp} facts={mcp.facts} top={<GuardedScene />} closing={<TeamScene page="mcp" />}>
      <PointList id="what-heading" {...mcp.what} drawing={<ToolsScene />} />
      <Topics id="tools-heading" {...mcp.inventory} tinted />
      <PointList id="api-heading" {...mcp.versus} drawing={<OneCallScene />} />
    </AiPage>
  )
}
