import type { Metadata } from 'next'
import { audit, AuditPage } from '@/features/linnworks'

export const metadata: Metadata = audit.meta

export default function Page() {
  return <AuditPage />
}
