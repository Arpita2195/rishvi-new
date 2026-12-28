import type { Metadata } from 'next'
import { LegalPage } from '@/features/legal'

export const metadata: Metadata = {
  title: 'Privacy Policy | Rishvi Ltd',
  description:
    "Review Rishvi Ltd's Privacy Policy to understand how we protect your data and ensure user privacy.",
}

export default function Page() {
  return <LegalPage page="privacy-policy" />
}
