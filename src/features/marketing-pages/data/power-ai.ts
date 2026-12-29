import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const powerAi: MarketingPage = {
  path: routes.powerAi,
  seoTitle: 'Power AI Solutions | Rishvi Ltd',
  description:
    'Rishvi Ltd offers cutting-edge Power AI solutions, leveraging advanced artificial intelligence technology to drive innovation and efficiency.',
  title: 'Power AI',
  parent: { label: 'Power Automate', path: routes.powerAutomate },
  blocks: [
    {
      type: 'duo',
      kicker: 'Power AI',
      heading: 'Leverage AI to unlock insights and drive innovation with Power AI solutions.',
      items: [
        {
          text: 'Experience the future with Power AI. We’re experts in **AI Builder, Azure AI models, and custom AI model integrations**. With our solutions, your business can harness the transformative power of artificial intelligence to make smarter, data-driven decisions.',
          drawing: 'aiReader',
        },
        {
          text: 'Power AI harnesses the potential of artificial intelligence to **transform data into actionable insights**. It enables businesses to automate processes, make data-driven decisions, and drive innovation. With advanced machine learning algorithms and predictive analytics, Power AI enhances efficiency and offers a competitive edge. Embrace Power AI to unlock new opportunities and optimize your operations.',
          drawing: 'aiInsights',
        },
      ],
    },
    { type: 'others', group: 'powers' },
  ],
}
