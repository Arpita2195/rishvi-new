import type { Metadata } from 'next'
import { PortfolioPage } from '@/features/portfolio'

export const metadata: Metadata = {
  title: 'Portfolio: Linnworks, Odoo & Shopify Projects | Rishvi',
  description:
    'See finished projects by Rishvi for businesses across the UK: integrations, online shops and digital work.',
}

export default function Page() {
  return <PortfolioPage />
}
