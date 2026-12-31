import type { Metadata } from 'next'
import { LegalPage } from '@/features/legal'

export const metadata: Metadata = {
  title: 'HabitFlow Terms of Use | Rishvi Ltd',
  description:
    'Terms of use for the HabitFlow habit tracking app by Rishvi Ltd, covering your account, acceptable use, subscriptions, liability and support.',
  // An app's own page: the app links to it, search engines need not list it
  robots: { index: false },
}

export default function Page() {
  return <LegalPage page="habitflow-terms-of-use" />
}
