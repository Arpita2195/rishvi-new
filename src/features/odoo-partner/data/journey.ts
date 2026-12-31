import type { TextItem } from '@/shared/types/content'

export const sync = {
  kicker: 'Integration',
  heading: 'Linnworks and Odoo, working as one',
  lead: 'Sales, fees, refunds, purchase orders and stock flowing automatically between the two systems, with one owner for each type of data.',
  linnworks: { name: 'Linnworks', text: 'Orders, channels, warehouse' },
  odoo: { name: 'Odoo', text: 'Accounting, purchasing, stock value' },
}

export type Direction = 'odoo' | 'linnworks' | 'both'

/** Six rows: the lines in Sync are drawn for this number */
export const flows: readonly { name: string; to: Direction }[] = [
  { name: 'Sales orders', to: 'odoo' },
  { name: 'Fees & refunds', to: 'odoo' },
  { name: 'Invoices', to: 'odoo' },
  { name: 'Purchase orders', to: 'linnworks' },
  { name: 'Stock levels', to: 'both' },
  { name: 'Product data', to: 'both' },
]

export const apps = {
  kicker: 'Odoo Apps',
  heading: 'Odoo apps we set up for you',
  lead: 'Start with the apps you need today and add more as you grow, all in one database.',
  base: 'All in one database',
}

export const move = {
  kicker: 'Migration',
  heading: 'Outgrowing Xero? Move to Odoo',
  lead: 'When stock, purchasing and operations live outside your accounting software, it is time to look at an ERP. We migrate without losing data, with a tested cut-over plan.',
  from: 'We migrate from',
}

export const rollout = {
  kicker: 'How It Works',
  heading: 'Your Odoo rollout plan',
}

export const rolloutSteps: readonly TextItem[] = [
  { title: 'Discovery', text: 'We map your processes, data and the systems Odoo must connect to.' },
  { title: 'Design & build', text: 'Configuration, custom modules and integrations, built in a test copy.' },
  { title: 'Migrate & test', text: 'Data moved and checked, with a rehearsed cut-over.' },
  { title: 'Train & support', text: 'Your team trained, and help when things change.' },
]
