import type { Metadata } from 'next'
import { HomePage } from '@/features/home'
import { ContactForm } from '@/features/lead-capture'

export const metadata: Metadata = {
  title: 'Rishvi Ltd-Linnworks Certified Partner & Integration Experts',
  description:
    'Rishvi Ltd, a Linnworks Certified Partner, builds custom scripts, macros, integrations and inventory solutions to streamline your eCommerce business.',
}

export default function Page() {
  return <HomePage form={<ContactForm />} />
}
