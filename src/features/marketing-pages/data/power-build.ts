import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const powerBuild: MarketingPage = {
  path: routes.powerBuild,
  seoTitle: 'Power Build: Apps on the Power Platform | Rishvi',
  description:
    'Business apps, workflows, chatbots and dashboards on the Microsoft Power Platform, built with your team by Rishvi.',
  title: 'Power Build',
  parent: { label: 'Power Automate', path: routes.powerAutomate },
  ctaHeading: 'Tell Us Which App Your Team Needs',
  blocks: [
    {
      type: 'stage',
      kicker: 'Power Build',
      heading: 'Apps, Workflows and Dashboards for Your Team',
      drawing: 'builder',
      texts: [
        'We **build apps, workflows, chatbots and dashboards** on the Microsoft Power Platform. If people in your team want to build their own, we show them how and help with the difficult parts.',
        'The Power Platform lets us **create, test and release an app quickly**, because many parts are ready to use. This suits apps for your own team, such as a stock check, an approval or a visit report. We connect the app to the data you already have and improve it after the first weeks of use.',
      ],
    },
    { type: 'others', group: 'powers' },
  ],
}
