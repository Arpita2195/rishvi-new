import type { Category, Project } from '../portfolio.types'
import screens from './screens.json'

export const title = 'Portfolio'

export const categories: readonly Category[] = [
  { id: 'websites', label: 'Website Development' },
  { id: 'apps', label: 'Mobile App Development' },
  { id: 'odoo', label: 'Odoo Apps' },
]

export const labels = {
  all: 'All',
  filter: 'Categories',
  visit: 'Visit Site:',
  live: 'Visit Site',
  details: 'View Details',
  discuss: 'Discuss a similar project',
}

/** The heights of the full-page screenshots; written by scripts/capture-portfolio.mjs. */
const SCREENS: Partial<Record<string, { desktop: number; mobile: number }>> = screens

/** Names and descriptions are in the words of each site. */
const website = (slug: string, name: string, href: `https://${string}`, description?: string): Project => ({
  slug,
  name,
  category: 'websites',
  href,
  description,
  tags: ['Website', new URL(href).hostname.replace(/^www\./, '')],
  screens: SCREENS[slug],
})

const app = (slug: string, name: string, id: string): Project => ({
  slug,
  name: `${name} for Linnworks`,
  category: 'apps',
  href: `https://play.google.com/store/apps/details?id=${id}&pcampaignid=web_share`,
  tags: ['Android', 'Google Play', 'Linnworks'],
  image: { alt: `Screens of the ${name} app on phones` },
})

const odoo = (slug: string, name: string): Project => ({
  slug,
  name,
  category: 'odoo',
  tags: ['Odoo'],
  image: { alt: `Screens of the ${name} app on desktop screens` },
})

/** In the order of the live page. */
export const projects: readonly Project[] = [
  website(
    'numero-insights',
    'NumeroInsights',
    'https://numeroinsights.com/',
    'NumeroInsights provides professional accounting, VAT compliance, audit and financial advisory services in Dubai, supporting businesses across the UAE.',
  ),
  website('nkb-stays', 'NKB Stays', 'https://nkbstays.com/', 'Serviced accommodation in south-east London'),
  website(
    'uk-e-invoicing',
    'UK e-Invoicing Solutions',
    'https://ukeinvoice.co.uk/',
    'UK e-Invoicing solutions for UK businesses. We provide consulting, implementation, and system integration services to support digital invoicing adoption.',
  ),
  website(
    'app-accountancy',
    'App Accountancy',
    'https://appaccountancy.com/',
    'App Accountancy is a leading full-service accounting firm providing expert tax, accounting, payroll, and financial consulting services for businesses and individuals.',
  ),
  website(
    'lima-and-co',
    'Lima & Co Tax and Accounting',
    'https://limaandco.com/',
    'We leverage top accounting platforms to simplify and optimize your financial operations.',
  ),
  website(
    'hyperstock',
    'Hyperstock App',
    'https://hyperstock.app/',
    'Manage stocks on the go with the Hyperstock Inventory App, the mobile solution for Linnworks users.',
  ),
  website('hyfecta', 'Hyfecta Group of Companies', 'https://hyfecta.com/', 'Driving Growth Through Technology, Finance and Data.'),
  website(
    'accuno-services',
    'Accuno Services',
    'https://accunoservices.com/',
    'Accuno Services offers expert accounting, bookkeeping, payroll, tax, VAT, and compliance solutions to help businesses stay compliant and grow confidently.',
  ),
  website(
    'it-manage-service',
    'Vasudha Techno Services',
    'https://itmanageservice.com/',
    'Vasudha Techno Services provides managed IT support, cloud solutions, network security, server support, and IT infrastructure services to help businesses run securely and efficiently.',
  ),
  website('alchemy-parts', 'Alchemy Parts', 'https://www.alchemyparts.co.uk/', 'Motorcycle Luggage & Accessories'),
  website(
    'effective-accountancy',
    'Effective Accountancy',
    'https://www.effectiveaccountancy.com/',
    'Effective Accountancy KPO Services Pvt Ltd offers professional outsourced accounting, tax preparation, and bookkeeping solutions for businesses worldwide.',
  ),
  website(
    'aum-reiki',
    'AUM Reiki',
    'https://aumreiki.co.uk/',
    'Discover AUM Reiki in London: Expert Reiki healing, meditation classes, and professional Reiki training. Embrace holistic wellness and spiritual balance today!',
  ),
  app('hyperstock-app', 'HyperStock', 'com.hyperstock'),
  app('hyperlook-app', 'HyperLook', 'com.hyperlook'),
  odoo('odoo-crm', 'Odoo CRM'),
  odoo('odoo-pos', 'Odoo POS'),
]
