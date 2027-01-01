import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'
import { serviceReviews } from './service-reviews'

export const powerAutomate: MarketingPage = {
  path: routes.powerAutomate,
  seoTitle: 'Microsoft Power Automate Services | Rishvi',
  description:
    'We build Power Automate workflows that replace repeated manual tasks between your business systems.',
  title: 'Power Automate',
  ctaHeading: 'Which Task Should Run by Itself?',
  blocks: [
    {
      type: 'split',
      kicker: 'Power Automate',
      heading: 'Let Power Automate Do the Repeated Work',
      paragraphs: [
        'Microsoft Power Automate **connects your programs and takes over repeated tasks**, such as copying data, asking for approval or sending a confirmation. We find the steps that cost your team the most time and build reliable workflows for them.',
      ],
      drawing: {
        src: '/services/automated-flow.webp',
        alt: 'Example of an automated flow: a new order is read and checked, a large one waits for approval, and for the others the stock is updated and the customer gets a confirmation. A list shows the latest runs.',
        width: 1600,
        height: 1209,
      },
    },
    {
      type: 'line',
      kicker: 'Services',
      heading: 'Power Automate Services',
      group: 'powers',
    },
    { type: 'testimonials', items: serviceReviews },
  ],
}
