import type { Metadata } from 'next'
import { DocsPage } from '@/features/docs'

export const metadata: Metadata = {
  title: 'Guides for Linnworks, Odoo and Our Apps | Rishvi',
  description:
    'Setup guides and user manuals for our Linnworks macros, integrations and apps, and for Odoo services and ecommerce development.',
}

export default function Page() {
  return <DocsPage />
}
