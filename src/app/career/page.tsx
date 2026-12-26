import type { Metadata } from 'next'
import { CareerPage } from '@/features/career'

export const metadata: Metadata = {
  title: 'Career at Rishvi Ltd | Join Our Team of Innovators',
  description:
    'Explore exciting career opportunities at Rishvi Ltd. Join a dynamic team, contribute to innovative projects, and grow your career in e-commerce and technology.',
}

export default function Page() {
  return <CareerPage />
}
