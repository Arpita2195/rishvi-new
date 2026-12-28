import type { Metadata } from 'next'
import { customizationHub, CustomizationPage } from '@/features/linnworks'

export const metadata: Metadata = customizationHub.meta

export default function Page() {
  return <CustomizationPage />
}
