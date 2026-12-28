import type { Metadata } from 'next'
import { apiIntegration, ServicePage } from '@/features/linnworks'

export const metadata: Metadata = apiIntegration.meta

export default function Page() {
  return <ServicePage page={apiIntegration} />
}
