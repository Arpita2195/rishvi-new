import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const businessConsultation: MarketingPage = {
  path: routes.businessConsultation,
  seoTitle: 'Business Consultation for E-commerce Businesses | Rishvi Ltd',
  description:
    'Business consultation for UK e-commerce businesses. We review your processes and systems and agree practical next steps with you. Book a free discussion.',
  title: 'Business Consultation',
  ctaHeading: 'Tell Us What You Would Like to Improve',
  blocks: [
    {
      type: 'split',
      kicker: 'Services',
      heading: 'Advice for Your Processes and Systems',
      paragraphs: [
        'Sometimes a business grows faster than the way it works. We look at your processes and systems with you and find the places where time, money or orders are lost.',
        'We talk to the people who do the work, compare how things run today with how they could run, and agree the next steps with you. You receive a clear order: what to change first, what can wait and what is fine as it is.',
      ],
      drawing: 'audit',
    },
    {
      type: 'split',
      kicker: 'How We Can Help',
      heading: 'From Advice to a Working Solution',
      paragraphs: ['If a step can be done by software, we can also build it for you. The same team knows Linnworks, Odoo and the other systems of an online shop.'],
      items: [
        {
          title: 'Automated Software',
          text: 'Software takes over repeated tasks, such as copying orders or checking stock. Your team makes fewer mistakes and has more time for customers.',
        },
      ],
      drawing: 'routine',
      flip: true,
    },
  ],
}
