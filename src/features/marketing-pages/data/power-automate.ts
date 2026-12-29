import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'
import { serviceReviews } from './service-reviews'

export const powerAutomate: MarketingPage = {
  path: routes.powerAutomate,
  seoTitle: 'Power Automate Workflow Automation | Rishvi Ltd',
  description:
    'Rishvi Ltd provides expert solutions using Power Automate to streamline and automate your business workflows.',
  title: 'Power Automate',
  blocks: [
    {
      type: 'split',
      kicker: 'Power Automate',
      heading: 'Streamline workflows and automate tasks with Power Automate.',
      paragraphs: [
        'Power Automate enables you to streamline workflows by **automating repetitive tasks and integrating various applications**. With its intuitive interface and powerful automation capabilities, you can improve efficiency and reduce manual effort. Set up automated processes across different platforms to save time and enhance productivity.',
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
      heading: 'Website Development Services',
      group: 'powers',
    },
    { type: 'testimonials', items: serviceReviews },
  ],
}
