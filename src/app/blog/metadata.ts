import type { Metadata } from 'next'

/** For /blog/ and its later pages, which name their number. */
export function blogMetadata(page = 1): Metadata {
  const later = page > 1 ? ` - Page ${page}` : ''
  return {
    title: `E-commerce, Linnworks and Odoo Blog${later} | Rishvi`,
    description: `${later ? `Page ${page} of our articles` : 'Articles'} on e-commerce automation, Linnworks, Odoo, e-invoicing and online shops, with practical advice from the team at Rishvi.`,
  }
}
