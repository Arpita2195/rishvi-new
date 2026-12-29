import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AuditForm, formsReady } from '@/features/lead-capture'
import { getMarketingPage, marketingPageSlugs, PageRenderer } from '@/features/marketing-pages'
import { routes } from '@/shared/config/routes'

interface PageProps {
  params: Promise<{ section: string }>
}

/** Every other address is a 404. */
export const dynamicParams = false

export function generateStaticParams() {
  return marketingPageSlugs.map(section => ({ section }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = getMarketingPage((await params).section)
  if (!page) return {}
  const { seoTitle, description, canonical } = page
  return { title: seoTitle, description, ...(canonical && { alternates: { canonical } }) }
}

export default async function Page({ params }: PageProps) {
  const page = getMarketingPage((await params).section)
  if (!page) notFound()
  const asksForAudit = page.path === routes.linnworksEfficiencyAudit || page.path === routes.linnworksReportingSql
  const form = asksForAudit && formsReady() ? <AuditForm /> : undefined
  return <PageRenderer page={page} form={form} />
}
