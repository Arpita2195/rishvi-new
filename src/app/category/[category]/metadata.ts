import type { Metadata } from 'next'

/** The title and description of each category. */
const categories: Record<string, { title: string; description: string }> = {
  odoo: {
    title: 'Odoo Guides and Advice',
    description: 'Odoo ERP guides from Rishvi Ltd, an Odoo partner: CRM, accounting, inventory, manufacturing, HR and integrations for growing businesses.',
  },
  'uae-e-invoicing': {
    title: 'UAE E-Invoicing Guides',
    description: 'UAE e-invoicing guides: mandate timeline, compliance requirements, ASPs, ERP integration and readiness steps for businesses preparing for go-live.',
  },
  'ecommerce-system-integrations': {
    title: 'E-commerce and Integration Guides',
    description: 'Guides and insights on ecommerce platforms, system integrations, APIs and automation from Rishvi Ltd, covering Linnworks, Shopify, WooCommerce and more.',
  },
  'odoo-vs-xero': {
    title: 'Odoo vs Xero: Comparisons',
    description: 'Odoo vs Xero comparisons: features, pricing, migration and integration advice to help growing businesses choose between ERP and accounting software.',
  },
  'uk-e-invoicing': {
    title: 'UK E-Invoicing Guides',
    description: 'UK e-invoicing guides: the 2029 mandate, Peppol, valid e-invoice rules, timelines and readiness checklists for VAT-registered businesses.',
  },
  linnworks: {
    title: 'Linnworks Guides and Advice',
    description: 'Practical Linnworks articles from Rishvi Ltd on rules, macros, reporting, integrations, warehouse workflows and automation for UK ecommerce businesses.',
  },
  linnacademy: {
    title: 'Linnacademy News',
    description: 'Rishvi Ltd at Linnacademy: event highlights, Linnworks insights and practical takeaways for ecommerce and operations teams.',
  },
}

type Props = { params: Promise<{ category: string; page?: string }> }

/** Later pages of a category name their number. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, page } = await params
  const words = categories[category]
  if (!words) return {}
  return {
    title: `${words.title}${page ? ` - Page ${page}` : ''} | Rishvi`,
    description: page ? `Page ${page}: ${words.description}` : words.description,
  }
}
