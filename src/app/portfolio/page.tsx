import type { Metadata } from 'next'
import { PortfolioPage } from '@/features/portfolio'

export const metadata: Metadata = {
  title: 'Portfolio: Linnworks, Odoo & Shopify Projects | Rishvi',
  description: 'Explore Rishvi Ltd’s portfolio showcasing completed digital, integration and eCommerce projects delivered for businesses across the UK.',
}

export default function Page() {
  return <PortfolioPage />
}
