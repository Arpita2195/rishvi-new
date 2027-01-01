import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const powerMigrate: MarketingPage = {
  path: routes.powerMigrate,
  seoTitle: 'Power Migrate: Move to the Power Platform | Rishvi',
  description:
    'We move manual processes and workflows from RPA tools, Nintex, K2 and other systems to the Microsoft Power Platform.',
  title: 'Power Migrate',
  parent: { label: 'Power Automate', path: routes.powerAutomate },
  ctaHeading: 'Plan Your Move to the Power Platform',
  blocks: [
    {
      type: 'stage',
      kicker: 'Power Migrate',
      heading: 'Move Your Workflows to the Power Platform',
      drawing: 'migration',
      texts: [
        'We move your **manual processes and workflows from RPA tools, Nintex, K2 and other systems** to the Microsoft Power Platform. At the same time we remove steps that nobody needs any more.',
        'A migration works when it is well prepared. We list what you have, decide with you what should move, and **test every workflow with real examples** before we switch. The old system keeps running until the new one is ready, so your team can go on working. Afterwards we check the data and stay available for questions.',
      ],
    },
    { type: 'others', group: 'powers' },
  ],
}
