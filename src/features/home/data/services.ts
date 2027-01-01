import { routes } from '@/shared/config/routes'
import type { Service } from '../home.types'

export const services: Service[] = [
  {
    title: 'Linnworks',
    description: 'Your sales channels, stock and couriers connected in one system.',
    linkLabel: 'Explore our Linnworks Services',
    href: routes.linnworks,
    drawing: 'stock',
  },
  {
    title: 'Macros',
    description: 'Order notes, labels and payment methods handled automatically.',
    linkLabel: 'Explore our Linnworks Macros',
    href: routes.macros,
    drawing: 'automation',
  },
  {
    title: 'Odoo ERP Solutions',
    description: 'Finance, sales, stock and operations together in one system.',
    linkLabel: 'Discover Odoo ERP Solutions',
    href: routes.odooPartner,
    drawing: 'apps',
  },
  {
    title: 'Digital Marketing',
    description: 'SEO, Google Ads, social media and email for online shops.',
    linkLabel: 'Learn About Digital Marketing',
    href: routes.digitalMarketing,
    drawing: 'growth',
  },
  {
    title: 'Software Development',
    description: 'Web applications and business software built around your work.',
    linkLabel: 'Explore Software Development',
    href: routes.softwareDevelopment,
    drawing: 'laptop',
  },
  {
    title: 'Business Consultation',
    description: 'A review of your processes, with clear and practical next steps.',
    linkLabel: 'Get Expert Business Consultation',
    href: routes.businessConsultation,
    drawing: 'consultation',
  },
  {
    title: 'Website Development',
    description: 'Online shops on Shopify, Magento and WooCommerce.',
    linkLabel: 'Discover Website Development',
    href: routes.websiteDevelopment,
    drawing: 'webShop',
  },
]
