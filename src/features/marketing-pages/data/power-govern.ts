import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const powerGovern: MarketingPage = {
  path: routes.powerGovern,
  seoTitle: 'Power Govern: Power Platform Governance | Rishvi',
  description:
    'Clear rules for your Microsoft Power Platform: who may build what, which data apps can use, and how you keep control.',
  title: 'Power Govern',
  parent: { label: 'Power Automate', path: routes.powerAutomate },
  ctaHeading: 'Bring Order to Your Power Platform',
  blocks: [
    {
      type: 'story',
      flip: true,
      kicker: 'Power Govern',
      heading: 'Keep Control of Your Power Platform',
      parts: [
        {
          paragraphs: [
            'When many people build apps and workflows, you need rules. We set up a **clear framework for your Power Platform**, install the Center of Excellence (COE) toolkit and check which connectors and extensions are safe to use.',
          ],
          drawing: 'govern',
        },
        {
          paragraphs: [
            'With these rules you **know which apps exist, who owns them and which data they use**. Policies stop sensitive data from leaving your company by mistake, and reports show what is used and what can be removed. This helps you meet your own rules and those of your industry without slowing down the people who build useful tools.',
          ],
          drawing: 'auditing',
        },
      ],
    },
    {
      type: 'split',
      kicker: 'Your rules',
      heading: 'What We Set Up for You',
      paragraphs: [
        'Good rules are short and clear. Everyone in your company should know what they may build, and **your IT team should see what is happening** without checking every app by hand.',
      ],
      points: [
        'Separate environments for testing and for daily work',
        'Data policies that decide which connectors may be used together',
        'User rights, so people see only the data they need',
        'An overview of all apps and flows with their owners',
        'A clear way to ask for a new app or a new connector',
        'A plan for apps whose owner leaves the company',
      ],
      drawing: 'rules',
    },
    {
      type: 'faq',
      plain: true,
      who: 'lena',
      intro: {
        kicker: 'Questions',
        heading: 'Questions About Governance',
        lead: 'Short answers for IT teams and managers.',
      },
      items: [
        {
          question: 'When do we need rules for the Power Platform?',
          answer: 'As soon as more than a few people build apps and flows. It is much easier to agree on rules at the beginning than to sort out many apps later.',
        },
        {
          question: 'What is the Center of Excellence toolkit?',
          answer: 'It is a set of apps, flows and dashboards from Microsoft for the people who manage the Power Platform. It lists your environments, apps and flows and shows who made them and how they are used.',
        },
        {
          question: 'Will rules slow our team down?',
          answer: 'They should not. People can still build what they need in a place that is made for it. Only apps that use sensitive data or that many people depend on need an extra check.',
        },
        {
          question: 'Can you check the apps we already have?',
          answer: 'Yes. We start with a list of your existing apps and flows, look at the data they use and tell you which ones need an owner, a change or can be removed.',
        },
      ],
    },
    { type: 'others', group: 'powers' },
  ],
}
