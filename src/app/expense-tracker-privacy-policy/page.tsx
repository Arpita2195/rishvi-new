import type { Metadata } from 'next'
import { LegalPage } from '@/features/legal'

export const metadata: Metadata = {
  title: 'Expense Tracker Privacy Policy | Rishvi Ltd',
  description:
    'Privacy policy for the Expense Tracker app by Rishvi Ltd: what data the app uses, how it is stored and protected, and your rights under UK GDPR.',
}

export default function Page() {
  return <LegalPage page="expense-tracker-privacy-policy" />
}
