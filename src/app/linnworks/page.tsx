import type { Metadata } from 'next'
import { hub, LinnworksPage } from '@/features/linnworks'

export const metadata: Metadata = hub.meta

export default function Page() {
  return <LinnworksPage />
}
