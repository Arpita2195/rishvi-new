import type { Metadata } from 'next'
import { onScreenHub, OnScreenPage } from '@/features/linnworks'

export const metadata: Metadata = onScreenHub.meta

export default function Page() {
  return <OnScreenPage />
}
