import type { Metadata } from 'next'
import { AboutPage } from '@/features/about'

export const metadata: Metadata = {
  title: 'About Rishvi Ltd | Linnworks Certified Partner',
  description:
    'About Rishvi Ltd: a Linnworks Certified Partner delivering custom scripts, macros, integrations and automation for eCommerce businesses.',
}

export default function Page() {
  return <AboutPage />
}
