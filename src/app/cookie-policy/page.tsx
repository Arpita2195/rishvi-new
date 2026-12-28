import type { Metadata } from 'next'
import { LegalPage } from '@/features/legal'

export const metadata: Metadata = {
  title: 'Cookie Policy | Rishvi Ltd',
  description:
    'How Rishvi Ltd uses cookies on rishvi.co.uk: what each cookie does, which need your consent, and how to change your choices at any time.',
}

export default function Page() {
  return <LegalPage page="cookie-policy" />
}
