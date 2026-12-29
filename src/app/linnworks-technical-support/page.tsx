import type { Metadata } from 'next'
import { support, SupportPage } from '@/features/linnworks'

export const metadata: Metadata = support.meta

export default function Page() {
  return <SupportPage />
}
