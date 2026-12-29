import type { Metadata } from 'next'
import { DocsPage } from '@/features/docs'

export const metadata: Metadata = {
  title: 'Docs - RISHVI LTD',
  description:
    'Rishvi Ltd documentation: setup guides and user manuals for our Linnworks macros, integrations, apps, Odoo services and ecommerce development.',
}

export default function Page() {
  return <DocsPage />
}
