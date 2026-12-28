import type { Metadata } from 'next'
import { LegalPage } from '@/features/legal'

export const metadata: Metadata = {
  title: 'Terms & Conditions | User Agreement and Legal Terms by Rishvi Ltd',
  description:
    "Review Rishvi Ltd's Terms & Conditions to understand the legal terms governing your use of our services.",
}

export default function Page() {
  return <LegalPage page="terms-conditions" />
}
