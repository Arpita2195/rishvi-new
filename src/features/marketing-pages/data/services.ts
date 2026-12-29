import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'
import { serviceReviews } from './service-reviews'

export const services: MarketingPage = {
  path: routes.services,
  seoTitle: 'Our Services | Comprehensive Solutions by Rishvi Ltd',
  description:
    'Explore the range of services offered by Rishvi Ltd, from advanced e-commerce solutions to IT consulting.',
  title: 'Services',
  blocks: [
    {
      type: 'featured',
      kicker: 'Featured Services',
      heading: 'Build Audience and Grow Your Business',
      lead: 'Offering tailored solutions to meet your unique needs with our featured services.',
      drawing: 'campus',
      main: {
        title: 'Advanced analytics',
        text: 'Synergistically pursue accurate initiatives without economically sound imperatives.',
        more: 'Professionally architect unique process improvements via optimal.',
        drawing: 'analytics',
        listTitle: 'Included with...',
        points: [
          'High -converting',
          'Personal branding',
          'Modernized prospecting',
          'Clean and modern',
          'Showcasing success',
          'Bootstrap latest version',
        ],
      },
      items: [
        {
          title: 'Automated Reports',
          text: 'Synergistically pursue accurate initiatives without economically imperatives.',
          drawing: 'reports',
        },
        {
          title: 'User Journey Flow',
          text: 'Quickly productize prospective value before collaborative benefits.',
          drawing: 'journey',
        },
        {
          title: 'Compare A/B Testing',
          text: 'Credibly disintermediate functional processes for team driven action.',
          drawing: 'abTest',
        },
        {
          title: 'Easy Customization',
          text: 'Dynamically develop ubiquitous opportunities whereas relationships.',
          drawing: 'customize',
        },
      ],
    },
    {
      type: 'split',
      kicker: "Let's Try! Get Free Support",
      heading: 'Start Your 14-Day Free Trial',
      paragraphs: ['We can help you to create your dream website for better business revenue.'],
      points: ['Free 14-day trial', 'No credit card required', 'Support'],
      button: { label: 'Contact With Us', href: routes.contactUs },
      drawing: 'trial',
    },
    { type: 'testimonials', items: serviceReviews },
    { type: 'others', group: 'services' },
  ],
}
