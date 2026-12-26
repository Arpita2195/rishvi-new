import type { Metadata } from 'next'
import { HireDeveloperPage } from '@/features/hire-developer'

export const metadata: Metadata = {
  title: 'Hire Linnworks & Odoo Developers | Rishvi Ltd',
  description: 'Hire developers from Rishvi Ltd for custom scripts, workflows, and seamless integrations.',
}

export default function Page() {
  return <HireDeveloperPage />
}
