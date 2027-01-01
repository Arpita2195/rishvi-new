import type { Metadata } from 'next'
import { AboutPage } from '@/features/about'

export const metadata: Metadata = {
  title: 'About Rishvi Ltd | Linnworks & E-commerce Specialists',
  description:
    'Meet Rishvi Ltd, a Linnworks Certified Partner with offices in London and Ahmedabad and more than 13 years of experience in e-commerce systems.',
}

export default function Page() {
  return <AboutPage />
}
