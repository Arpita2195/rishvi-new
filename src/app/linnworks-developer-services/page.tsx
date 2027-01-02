import type { Metadata } from 'next'
import { LinnworksDeveloperServicesPage } from '@/features/linnworks-developer-services'

export const metadata: Metadata = {
  title: 'Linnworks Developers for Custom Projects | Rishvi',
  description:
    'Linnworks developers for C# macros, SQL scripts, API integrations and on-screen apps. Tell us what your setup should do.',
}

export default function Page() {
  return <LinnworksDeveloperServicesPage />
}
