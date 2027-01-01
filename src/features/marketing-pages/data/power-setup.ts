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
    {
      type: 'steps',
      row: 'low',
      kicker: 'Your start',
      heading: 'What Happens in the Envisioning Workshop',
      items: [
        {
          title: 'Talk About Your Work',
          text: 'We look at the tasks that cost your team the most time.',
          drawing: 'consultation',
        },
        {
          title: 'Choose First Use Cases',
          text: 'We pick the ideas that are useful and can be built quickly.',
          drawing: 'goals',
        },
        {
          title: 'Build a Small Example',
          text: 'You see a working app or flow for one of your own tasks.',
          drawing: 'prototype',
        },
        {
          title: 'Plan the Next Steps',
          text: 'You get a plan that shows what to build next and who does it.',
          drawing: 'phases',
        },
      ],
    },
    {
      type: 'split',
      flip: true,
      kicker: 'The foundation',
      heading: 'What Is Ready After the Setup',
      paragraphs: [
        'The workshop shows what is possible. The setup makes sure **the platform is ready for daily use in your company**, so the first app does not have to be built again later.',
      ],
      points: [
        'Environments for building, testing and daily work',
        'User rights for the people who build and the people who use apps',
        'Connections to the programs and data you already use',
        'Basic data policies, so information stays in your company',
        'An introduction for the team that manages the platform',
      ],
      drawing: 'training',
    },
    { type: 'others', group: 'powers' },
  ],
}
