import type { Metadata } from 'next'
import { HomePage } from '@/features/home'
import { ContactForm } from '@/features/lead-capture'

export const metadata: Metadata = {
  title: 'Linnworks Certified Partner: Integration & Automation | Rishvi',
  description:
    'Linnworks macros, custom scripts, integrations and apps for online sellers, with Odoo, e-invoicing and web development from the same team.',
}

export default function Page() {
  return <HomePage form={<ContactForm />} />
}
