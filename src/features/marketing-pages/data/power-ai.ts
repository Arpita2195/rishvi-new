import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const powerAi: MarketingPage = {
  path: routes.powerAi,
  seoTitle: 'Power AI: AI Builder and Azure AI Services | Rishvi',
  description:
    'We add AI to your business processes with AI Builder, Azure AI models and your own models, for example to read documents or find patterns.',
  title: 'Power AI',
  parent: { label: 'Power Automate', path: routes.powerAutomate },
  ctaHeading: 'Where Could AI Save You Time?',
  blocks: [
    {
      type: 'duo',
      kicker: 'Power AI',
      heading: 'AI for Documents, Data and Daily Decisions',
      items: [
        {
          text: 'We add AI to the processes you already have, with **AI Builder, Azure AI models and your own AI models**. A typical start is a task where someone reads and types data all day, such as invoices, forms or emails.',
          drawing: 'aiReader',
        },
        {
          text: 'AI can also **find patterns in your data**: which products sell together, which orders look unusual, or how demand may change. We start with one clear question, test the result with your real data and only then build it into your daily work.',
          drawing: 'aiInsights',
        },
      ],
    },
    { type: 'others', group: 'powers' },
  ],
}
