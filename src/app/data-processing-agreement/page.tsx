import type { Metadata } from 'next'
import { LegalPage } from '@/features/legal'

export const metadata: Metadata = {
  title: 'Data Processing Agreement (DPA) | Rishvi Ltd',
  description:
    'Rishvi Ltd Data Processing Agreement: our UK GDPR Article 28 obligations as your processor for Linnworks, Odoo, HyperStock and e-invoicing services.',
}

export default function Page() {
  return <LegalPage page="data-processing-agreement" />
}
