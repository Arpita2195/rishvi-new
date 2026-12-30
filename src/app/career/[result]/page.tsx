import type { Metadata } from 'next'
import { LeadResult } from '@/features/lead-capture'

export const dynamicParams = false

export const metadata: Metadata = {
  title: 'Career at Rishvi Ltd',
  robots: { index: false },
  alternates: { canonical: null },
}

export function generateStaticParams() {
  return [{ result: 'sent' }, { result: 'not-sent' }]
}

export default async function Page({ params }: PageProps<'/career/[result]'>) {
  const { result } = await params
  return <LeadResult form="career" sent={result === 'sent'} />
}
