import type { Metadata } from 'next'
import { HireDeveloperPage } from '@/features/hire-developer'

export const metadata: Metadata = {
  title: 'Hire Linnworks, Odoo and Web Developers | Rishvi',
  description:
    'Hire a developer from Rishvi by the hour, part-time or full-time. Share your requirements, get matched and start with a free consultation.',
}

export default function Page() {
  return <HireDeveloperPage />
}
