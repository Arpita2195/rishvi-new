import type { Metadata } from 'next'
import { BlogPage } from '@/features/blog'

export const metadata: Metadata = {
  title: 'Rishvi Blog | E-commerce Automation & Growth Insights',
  description: 'Explore expert blog on e-commerce automation, Linnworks integrations, custom development, and business scaling. Stay updated with practical insights from Rishvi.',
}

export default function Page() {
  return <BlogPage />
}
