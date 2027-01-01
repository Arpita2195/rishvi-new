import { routes, type RoutePath } from '@/shared/config/routes'

export const popular = {
  kicker: 'Linnworks Services',
  heading: 'Popular Linnworks Services',
  lead: 'Seven ways we help Linnworks users, from a free audit to AI agents.',
  hint: 'Click a card to see more',
  button: 'Learn more about Linnworks',
}

export interface PopularService {
  name: string
  text: string
  /** One line about our experience with it */
  fact?: string
  image: string
  /** The part of the picture that the card shows; the middle if left out */
  focus?: string
  href: RoutePath
}

/** The services of the Linnworks menu that carry its name, in the words of their pages */
export const popularServices: readonly PopularService[] = [
  {
    name: 'Linnworks AI Agent',
    text: 'An agent that checks stock, spots blocked orders and drafts purchase orders for your approval. Coming soon, with custom agents available now.',
    fact: 'Approval before any change',
    image: '/home/products/linnworks-ai-agent.webp',
    href: routes.linnworksAiAgent,
  },
  {
    name: 'Linnworks MCP Server',
    text: "Rishvi's Linnworks MCP server gives AI assistants and agents 33 tools for stock, orders, sales, purchasing, warehouses and returns, with write access locked down.",
    fact: '33 Linnworks MCP tools',
    image: '/services/automated-flow.webp',
    focus: 'left',
    href: routes.linnworksMcpServer,
  },
  {
    name: 'Linnworks API Integration',
    text: 'Custom Linnworks API integrations for marketplaces, ERP/accounting and couriers.',
    image: '/services/website-hyperstock.webp',
    href: routes.linnworksApiIntegration,
  },
  {
    name: 'Linnworks Automation & Rules Engine',
    text: 'Fix complex Linnworks Rules Engine setups and automate manual order work.',
    image: '/home/products/rules-engine.webp',
    href: routes.linnworksAutomationRulesEngine,
  },
  {
    name: 'Linnworks Reporting & SQL',
    text: 'Custom SQL reports, data extracts and management dashboards for Linnworks.',
    fact: '850+ scripts developed',
    image: '/linnworks/hyperlook-for-linnworks/total-orders.webp',
    focus: '50% 22%',
    href: routes.linnworksReportingSql,
  },
  {
    name: 'Linnworks Optimisation Services',
    text: 'Get more from the Linnworks setup you already have. We fix workflows, rules, and reporting that have drifted out of sync before any new development begins.',
    image: '/home/products/hyperstock-ai.webp',
    href: routes.linnworksOptimisationServices,
  },
  {
    name: 'Linnworks Efficiency Audit',
    text: "Get a free 30-minute Linnworks Efficiency Audit from a Certified Partner with 13+ years' experience.",
    fact: 'Free, 30 minutes',
    image: '/linnworks/technical-support/support-call.webp',
    href: routes.linnworksEfficiencyAudit,
  },
]
