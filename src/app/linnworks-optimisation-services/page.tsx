import type { Metadata } from 'next'
import { optimisation, ServicePage } from '@/features/linnworks'

export const metadata: Metadata = optimisation.meta

export default function Page() {
  return <ServicePage page={optimisation} />
}
