import type { Metadata } from 'next'
import { shippingHub, ShippingPage } from '@/features/linnworks'

export const metadata: Metadata = shippingHub.meta

export default function Page() {
  return <ShippingPage />
}
