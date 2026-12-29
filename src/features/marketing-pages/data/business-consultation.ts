import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const businessConsultation: MarketingPage = {
  path: routes.businessConsultation,
  seoTitle: 'Business Consultation for E-commerce Businesses | Rishvi Ltd',
  description:
    'Business consultation for UK e-commerce businesses. We review your processes and systems and agree practical next steps with you. Book a free discussion.',
  title: 'Business Consultation',
  blocks: [
    {
      type: 'split',
      kicker: 'Services',
      heading: 'Business Consultation',
      paragraphs: [
        'Gain strategic insights and tailored solutions with our business consultation services, designed to optimize operations, drive growth, and achieve your goals effectively.',
        'Business consultation provides the strategic insights and expert advice necessary to elevate your organization. Our tailored solutions are designed to drive growth, enhance efficiency, and ensure long-term success. Whether you’re navigating challenges or seeking new opportunities, our expertise will guide your business towards its goals.',
      ],
      drawing: 'audit',
    },
    {
      type: 'split',
      kicker: 'How We Can Help',
      heading: 'What we provide',
      paragraphs: ['Offering tailored solutions to meet your unique needs with our featured services.'],
      items: [
        {
          title: 'Automated Software',
          text: 'Automated software enhances efficiency by streamlining repetitive tasks and reducing manual errors. It allows your team to focus on more strategic activities, boosting overall productivity.',
        },
      ],
      drawing: 'routine',
      flip: true,
    },
  ],
}
