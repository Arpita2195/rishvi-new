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
    {
      type: 'steps',
      row: 'low',
      kicker: 'How we work',
      heading: 'How Your Migration Runs',
      items: [
        {
          title: 'List What You Have',
          text: 'We collect your workflows, the systems they use and the people who need them.',
          drawing: 'content',
        },
        {
          title: 'Decide What Moves',
          text: 'Together we choose what to move, what to simplify and what to switch off.',
          drawing: 'strategy',
        },
        {
          title: 'Build and Test',
          text: 'We build each workflow on the Power Platform and test it with real examples.',
          drawing: 'testing',
        },
        {
          title: 'Switch and Support',
          text: 'Your team changes to the new workflows, and we stay available for questions.',
          drawing: 'support',
        },
      ],
    },
    {
      type: 'faq',
      plain: true,
      who: 'noah',
      intro: {
        kicker: 'Questions',
        heading: 'Questions About the Move',
        lead: 'What to know before you leave your old system.',
      },
      items: [
        {
          question: 'Which systems can you move from?',
          answer: 'We move workflows from RPA tools, Nintex, K2 and other systems, and also processes that your team still does by hand, for example with spreadsheets and emails.',
        },
        {
          question: 'Can we keep working during the migration?',
          answer: 'Yes. The old system keeps running until the new workflows are tested. We can also move one workflow after another, so that the change stays small for your team.',
        },
        {
          question: 'Is every workflow copied exactly?',
          answer: 'Not always, and that is a good thing. Old workflows often contain steps nobody needs any more. We keep what matters and leave out the rest.',
        },
        {
          question: 'How long does a migration take?',
          answer: 'That depends on how many workflows you have and how many systems they use. After we have listed them, we can give you a realistic plan.',
        },
      ],
    },
    { type: 'others', group: 'powers' },
  ],
}
