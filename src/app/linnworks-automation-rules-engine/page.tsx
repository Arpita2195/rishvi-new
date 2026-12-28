import type { Metadata } from 'next'
import { automation, ServicePage } from '@/features/linnworks'

export const metadata: Metadata = automation.meta

export default function Page() {
  return <ServicePage page={automation} />
}
