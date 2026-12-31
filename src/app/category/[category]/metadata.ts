import type { Metadata } from 'next'

/** The words of the WordPress category pages. */
const categories: Record<string, Metadata> = {
  odoo: {
    title: 'Odoo - RISHVI LTD',
    description: 'Odoo ERP guides from Rishvi Ltd, an Odoo partner: CRM, accounting, inventory, manufacturing, HR and integrations for growing businesses.',
  },
  'uae-e-invoicing': {
    title: 'UAE E-Invoicing - RISHVI LTD',
    description: 'UAE e-invoicing guides: mandate timeline, compliance requirements, ASPs, ERP integration and readiness steps for businesses preparing for go-live.',
  },
  'ecommerce-system-integrations': {
    title: 'Ecommerce & System Integrations - RISHVI LTD',
    description: 'Guides and insights on ecommerce platforms, system integrations, APIs and automation from Rishvi Ltd, covering Linnworks, Shopify, WooCommerce and more.',
  },
  'odoo-vs-xero': {
    title: 'Odoo vs Xero - RISHVI LTD',
    description: 'Odoo vs Xero comparisons: features, pricing, migration and integration advice to help growing businesses choose between ERP and accounting software.',
  },
  'uk-e-invoicing': {
    title: 'UK E-Invoicing - RISHVI LTD',
    description: 'UK e-invoicing guides: the 2029 mandate, Peppol, valid e-invoice rules, timelines and readiness checklists for VAT-registered businesses.',
  },
  linnworks: {
    title: 'Linnworks - RISHVI LTD',
    description: 'Practical Linnworks articles from Rishvi Ltd on rules, macros, reporting, integrations, warehouse workflows and automation for UK ecommerce businesses.',
  },
  linnacademy: {
    title: 'linnacademy - RISHVI LTD',
    description: 'Rishvi Ltd at Linnacademy: event highlights, Linnworks insights and practical takeaways for ecommerce and operations teams.',
  },
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  return categories[(await params).category] ?? {}
}
