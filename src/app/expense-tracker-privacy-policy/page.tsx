import type { Metadata } from 'next'
import { LegalPage } from '@/features/legal'

export const metadata: Metadata = {
  title: 'Expense Tracker Privacy Policy | Rishvi Ltd',
  description:
    'Privacy policy for the Expense Tracker app by Rishvi Ltd: what data the app uses, how it is stored and protected, and your rights under UK GDPR.',
  // An app's own page: the app links to it, search engines need not list it
  robots: { index: false },
}

export default function Page() {
  return <LegalPage page="expense-tracker-privacy-policy" />
}
