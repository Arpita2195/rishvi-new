import type { Metadata } from 'next'
import { OdooPartnerPage } from '@/features/odoo-partner'

export const metadata: Metadata = {
  title: 'Odoo Partner UK | ERP Implementation & Support | Rishvi',
  description:
    'Rishvi is an official Odoo Partner in the UK offering ERP implementation, customization, integration, and migration services.',
}

export default function Page() {
  return <OdooPartnerPage />
}
