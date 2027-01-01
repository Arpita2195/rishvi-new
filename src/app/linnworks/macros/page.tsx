import type { Metadata } from 'next'
import { MacrosPage } from '@/features/linnworks'

export const metadata: Metadata = {
  title: 'Linnworks Macros for Orders, Labels and Stock | Rishvi',
  description:
    'Ready-made and custom Linnworks macros that handle notes, labels, payment methods and archiving. Built by a Linnworks Certified Partner.',
}

export default function Page() {
  return <MacrosPage />
}
