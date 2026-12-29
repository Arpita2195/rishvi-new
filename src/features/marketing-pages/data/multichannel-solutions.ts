import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const multichannelSolutions: MarketingPage = {
  path: routes.multichannelSolutions,
  seoTitle: 'Multichannel Solutions | Comprehensive Integration by Rishvi Ltd',
  description:
    'Rishvi Ltd offers comprehensive multichannel solutions to streamline and integrate your sales channels.',
  title: 'Multichannel Solutions',
  bannerDrawing: 'stock',
  blocks: [
    {
      type: 'mosaic',
      items: [
        {
          title: 'Services For Non Profit Organisation',
          text: 'Empower your mission with tailored services designed for non-profit organizations.',
          drawing: 'nonProfit',
        },
        {
          title: 'Strategic Human Resource Management',
          text: 'Align your workforce with business goals through strategic human resource management.',
          drawing: 'workforce',
        },
        {
          title: 'Appraising Organizational Performance',
          text: 'Assess and enhance efficiency by appraising organizational performance effectively.',
          drawing: 'appraisal',
        },
        {
          title: 'Change Management',
          text: 'Guide your organization through transitions smoothly with effective change management strategies.',
          drawing: 'change',
        },
        {
          title: 'Strategic Marketing',
          text: 'Drive growth and market presence with targeted and strategic marketing initiatives.',
          drawing: 'strategy',
        },
        {
          title: 'Training',
          text: 'Enhance skills and knowledge with comprehensive, tailored training programs.',
          drawing: 'training',
        },
      ],
    },
  ],
}
