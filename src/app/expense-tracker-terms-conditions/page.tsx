import type { Metadata } from 'next'
import { LegalPage } from '@/features/legal'

export const metadata: Metadata = {
  title: 'Expense Tracker Terms & Conditions | Rishvi Ltd',
  description:
    'Terms and conditions for using the Expense Tracker app by Rishvi Ltd, including your account, acceptable use, liability and how to contact us.',
}

export default function Page() {
  return <LegalPage page="expense-tracker-terms-conditions" />
}
