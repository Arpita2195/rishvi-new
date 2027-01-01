import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const multichannelSolutions: MarketingPage = {
  path: routes.multichannelSolutions,
  seoTitle: 'Multichannel Selling Solutions & Integrations | Rishvi',
  description:
    'Sell on several marketplaces and your own shop from one system. Rishvi connects your channels, keeps stock in sync and automates orders and shipping.',
  title: 'Multichannel Solutions',
  bannerDrawing: 'stock',
  ctaHeading: 'Bring All Your Sales Channels Together',
  blocks: [
    {
      type: 'mosaic',
      kicker: 'What we do',
      heading: 'One System for All Your Sales Channels',
      items: [
        {
          title: 'Channel Integration',
          text: 'Connect your marketplaces and your own online shop to one system, so all orders arrive in the same place.',
          drawing: 'connected',
        },
        {
          title: 'Stock Synchronisation',
          text: 'Keep stock levels the same on every channel, so you do not sell items you no longer have.',
          drawing: 'shelves',
        },
        {
          title: 'Order Automation',
          text: 'Let rules and macros assign payment methods, notes and shipping services to each order.',
          drawing: 'rules',
        },
        {
          title: 'Shipping Integration',
          text: 'Print shipping labels and send tracking numbers back to the sales channel from one screen.',
          drawing: 'label',
        },
        {
          title: 'Sales and Stock Reports',
          text: 'See what sells on which channel with reports made for your business.',
          drawing: 'sql',
        },
        {
          title: 'Support and Training',
          text: 'Get help from a certified Linnworks partner when you add a channel or change how you work.',
          drawing: 'ongoing',
        },
      ],
    },
  ],
}
