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
    {
      type: 'services',
      kicker: 'Examples',
      heading: 'Where AI Can Help Your Team',
      lead: 'These tasks are a good start, because people repeat them every day and the result is easy to check.',
      items: [
        {
          title: 'Read Invoices and Forms',
          text: 'AI reads the supplier, the date and the amounts from a document, so nobody has to type them.',
          drawing: 'ledger',
        },
        {
          title: 'Sort Incoming Emails',
          text: 'A flow recognises what an email is about and passes it to the right person or folder.',
          drawing: 'newsletter',
        },
        {
          title: 'Answer Common Questions',
          text: 'A chatbot answers questions your team or your customers ask again and again.',
          drawing: 'support',
        },
        {
          title: 'Plan Stock Ahead',
          text: 'Past orders show how demand may change, so you can order stock in good time.',
          drawing: 'forecast',
        },
        {
          title: 'Spot Unusual Orders',
          text: 'AI points out orders that look different from the others, and a person decides what to do.',
          drawing: 'uxCheck',
        },
        {
          title: 'Write First Drafts',
          text: 'AI prepares a reply or a product text, and your team checks it before it goes out.',
          drawing: 'content',
        },
      ],
    },
    {
      type: 'faq',
      plain: true,
      who: 'sam',
      intro: {
        kicker: 'Questions',
        heading: 'Questions About Power AI',
        lead: 'What companies usually want to know before they start with AI.',
      },
      items: [
        {
          question: 'What is AI Builder?',
          answer: 'AI Builder is the part of the Microsoft Power Platform that adds AI to apps and flows. It has ready-made models, for example for invoices and text, and you can train your own models with your own examples.',
        },
        {
          question: 'Do we need our own data?',
          answer: 'For ready-made models you do not. They work from the start with common documents. If you want a model of your own, for example for a special form, it needs examples from your daily work to learn from.',
        },
        {
          question: 'Does a person still check the result?',
          answer: 'Yes, where it matters. We build the flow so that unclear cases go to a person in your team, for example when an amount is hard to read or an order is unusually large.',
        },
        {
          question: 'What should we start with?',
          answer: 'With one task that takes a lot of time and follows a clear pattern. We test it with your real data first, so you can see whether it is worth it before we build more.',
        },
      ],
    },
    { type: 'others', group: 'powers' },
  ],
}
