import type { Metadata } from 'next'
import { BookingPage } from '@/features/booking'

export const metadata: Metadata = {
  title: 'Book a Free Linnworks Consultation | Rishvi Ltd',
  description:
    'Choose a time to talk with a Linnworks specialist about integration, automation, support or stock control.',
}

export default function Page() {
  return <BookingPage />
}
