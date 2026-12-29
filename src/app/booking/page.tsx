import type { Metadata } from 'next'
import { BookingPage } from '@/features/booking'

export const metadata: Metadata = {
  title: 'Book Linnworks Technical Support | Rishvi Ltd',
  description:
    "Book Linnworks technical support with Rishvi Ltd's certified experts for integration, troubleshooting and inventory management help.",
}

export default function Page() {
  return <BookingPage />
}
