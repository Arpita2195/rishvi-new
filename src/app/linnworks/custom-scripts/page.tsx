import type { Metadata } from 'next'
import { customScripts, CustomScriptsPage } from '@/features/linnworks'

export const metadata: Metadata = customScripts.meta

export default function Page() {
  return <CustomScriptsPage />
}
