import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'
import { serviceReviews } from './service-reviews'

export const services: MarketingPage = {
  path: routes.services,
  seoTitle: 'Linnworks, Odoo, E-Invoicing & Web Services | Rishvi',
  description:
    'See what Rishvi does for online sellers: Linnworks integration and automation, Odoo ERP, e-invoicing for the UK and UAE, websites, software and marketing.',
  title: 'Services',
  blocks: [
    {
      type: 'featured',
      kicker: 'Our Services',
      heading: 'Linnworks, Odoo and E-Commerce Services',
      lead: 'We connect, automate and build the systems behind online shops: orders, stock, accounting, invoicing and the website itself.',
      drawing: 'campus',
      main: {
        title: 'Linnworks Services',
        text: 'We connect your sales channels, stock and couriers in Linnworks and automate the steps your team still does by hand.',
        more: 'Rishvi is a certified Linnworks partner.',
        drawing: 'connected',
        listTitle: 'What we do in Linnworks',
        points: [
          'Macros',
          'Custom scripts',
          'Channel integrations',
          'Shipping integrations',
          'On-screen automation',
          'Technical support',
        ],
        link: { label: 'Explore Linnworks services', href: routes.linnworks },
      },
      items: [
        {
          title: 'Odoo ERP',
          text: 'Setup, customisation, integration, migration and training for Odoo.',
          drawing: 'erp',
          link: { label: 'Explore Odoo services', href: routes.odooPartner },
        },
        {
          title: 'E-Invoicing',
          text: 'Preparation and system integration for e-invoicing in the UK and the UAE.',
          drawing: 'ledger',
          link: { label: 'Explore UK e-invoicing', href: routes.ukEInvoicing },
        },
        {
          title: 'Website Development',
          text: 'Online shops on Shopify, Magento, WooCommerce, BigCommerce and WordPress.',
          drawing: 'customize',
          link: { label: 'Explore website development', href: routes.websiteDevelopment },
        },
        {
          title: 'Power Automate',
          text: 'Automatic workflows and reports with the Microsoft Power Platform.',
          drawing: 'reports',
          link: { label: 'Explore Power Automate', href: routes.powerAutomate },
        },
      ],
    },
    {
      type: 'split',
      kicker: 'Free Efficiency Audit',
      heading: 'Start With a Free 30-Minute Linnworks Audit',
      paragraphs: [
        'We look at how you use Linnworks today and show you where automation or an integration would save time.',
        `Need help with another service? [Contact us](${routes.contactUs}) and tell us what you are working on.`,
      ],
      points: ['Free, 30 minutes', 'With a certified Linnworks partner', 'Clear next steps for your team'],
      button: { label: 'Book Your Free Audit', href: routes.linnworksEfficiencyAudit },
      drawing: 'audit',
    },
    { type: 'testimonials', items: serviceReviews },
    { type: 'others', group: 'services', heading: 'More Services From Rishvi' },
  ],
}
