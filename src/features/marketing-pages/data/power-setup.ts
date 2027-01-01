import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const powerSetup: MarketingPage = {
  path: routes.powerSetup,
  seoTitle: 'Power Setup: Start With the Power Platform | Rishvi',
  description:
    'Start with the Microsoft Power Platform: workshop, first use cases, setup and a small working example from Rishvi.',
  title: 'Power Setup',
  parent: { label: 'Power Automate', path: routes.powerAutomate },
  ctaHeading: 'Plan Your Start With the Power Platform',
  blocks: [
    {
      type: 'story',
      kicker: 'Power Setup',
      heading: 'A Good Start With the Power Platform',
      parts: [
        {
          paragraphs: [
            'We help you start with the Microsoft Power Platform. In an **Envisioning Workshop we find your first use cases, set up the platform and build a small working example**. You leave with a plan for the next steps.',
          ],
          drawing: 'roadmap',
        },
        {
          paragraphs: [
            'A good start saves work later. We set up **environments, user rights and connections for your company**, so apps and data are separated properly from the beginning. We also explain the settings to your team, so you can manage the platform yourselves and add more apps when you need them.',
          ],
          drawing: 'switches',
        },
      ],
    },
    { type: 'others', group: 'powers' },
  ],
}
