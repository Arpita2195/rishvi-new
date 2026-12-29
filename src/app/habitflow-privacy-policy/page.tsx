import type { Metadata } from 'next'
import { LegalPage } from '@/features/legal'

export const metadata: Metadata = {
  title: 'HabitFlow Privacy Policy | Rishvi Ltd',
  description:
    'Privacy policy for the HabitFlow app by Rishvi Ltd: what data the app collects, how it is used and protected, and your rights under UK GDPR.',
}

export default function Page() {
  return <LegalPage page="habitflow-privacy-policy" />
}
