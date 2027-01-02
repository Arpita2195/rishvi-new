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
    {
      type: 'services',
      kicker: 'What we build',
      heading: 'What You Can Build on the Power Platform',
      lead: 'Each part works alone, and together they cover a whole process.',
      items: [
        {
          title: 'Apps for Your Team',
          text: 'Forms and lists for phone, tablet and computer, such as a stock check or a visit report.',
          drawing: 'apps',
        },
        {
          title: 'Automated Workflows',
          text: 'A flow sends reminders, asks for approval and copies data between your programs.',
          drawing: 'workflow',
        },
        {
          title: 'Chatbots',
          text: 'A chatbot answers common questions on your website or inside Microsoft Teams.',
          drawing: 'support',
        },
        {
          title: 'Dashboards',
          text: 'Power BI shows your figures in clear charts that update with your data.',
          drawing: 'reports',
        },
        {
          title: 'Websites With a Login',
          text: 'Customers or suppliers sign in and see their own orders, requests or documents.',
          drawing: 'hosting',
        },
        {
          title: 'Connections',
          text: 'Your app works with the data you already have, for example in Excel, SharePoint or SQL.',
          drawing: 'connected',
        },
      ],
    },
    {
      type: 'steps',
      row: 'low',
      kicker: 'How we work',
      heading: 'From the Idea to an App Your Team Uses',
      items: [
        {
          title: 'Understand the Task',
          text: 'Your team shows us how the work is done today and what takes too long.',
          drawing: 'clientTalk',
        },
        {
          title: 'Show a First Version',
          text: 'You click through a simple version early and tell us what is missing.',
          drawing: 'prototype',
        },
        {
          title: 'Connect and Test',
          text: 'We connect the app to your data and test it with real examples.',
          drawing: 'testing',
        },
        {
          title: 'Release and Improve',
          text: 'Your team starts using the app, and we improve it after the first weeks.',
          drawing: 'ongoing',
        },
      ],
    },
    { type: 'others', group: 'powers' },
  ],
}
