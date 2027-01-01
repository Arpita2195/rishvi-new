import { routes } from '@/shared/config/routes'
import type { Service } from '../home.types'

export const services: Service[] = [
  {
    title: 'Linnworks',
    description:
      'Connect your sales channels, stock and couriers in Linnworks, with a certified partner beside you.',
    linkLabel: 'Explore our Linnworks Services',
    href: routes.linnworks,
    drawing: 'stock',
  },
  {
    title: 'Macros',
    description: 'Let Linnworks handle repeated steps such as order notes, labels and payment methods.',
    linkLabel: 'Explore our Linnworks Macros',
    href: routes.macros,
    drawing: 'automation',
  },
  {
    title: 'Odoo ERP Solutions',
    description:
      'Run finance, sales, stock and operations in one Odoo system, set up by an Odoo partner.',
    linkLabel: 'Discover Odoo ERP Solutions',
    href: routes.odooPartner,
    drawing: 'apps',
  },
  {
    title: 'Digital Marketing',
    description:
      "SEO, Google Ads, social media and email marketing for online shops.",
    linkLabel: 'Learn About Digital Marketing',
    href: routes.digitalMarketing,
    drawing: 'growth',
  },
  {
    title: 'Software Development',
    description:
      'Web applications and business software, from the first design to launch and support.',
    linkLabel: 'Explore Software Development',
    href: routes.softwareDevelopment,
    drawing: 'laptop',
  },
  {
    title: 'Business Consultation',
    description: 'A review of your processes and systems, with practical next steps.',
    linkLabel: 'Get Expert Business Consultation',
    href: routes.businessConsultation,
    drawing: 'consultation',
  },
  {
    title: 'Website Development',
    description:
      'Online shops and websites on Shopify, Magento, WooCommerce and more.',
    linkLabel: 'Discover Website Development',
    href: routes.websiteDevelopment,
    drawing: 'webShop',
  },
]
