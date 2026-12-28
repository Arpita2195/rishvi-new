import type { Metadata } from 'next'
import { MacrosPage } from '@/features/linnworks'

export const metadata: Metadata = {
  title: 'Linnworks Macros | Custom Automation | Rishvi Ltd',
  description:
    'Rishvi Ltd offers expert macros development services to automate repetitive tasks and enhance productivity.',
}

export default function Page() {
  return <MacrosPage />
}
