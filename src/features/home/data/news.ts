import { pageHref, routes } from '@/shared/config/routes'
import type { NewsItem } from '@/shared/components/sections/News'

export const newsIntro = {
  kicker: 'Our Latest Update',
  heading: 'Read Our Latest News',
  lead: 'Stay updated with the latest news and insights from our industry and beyond.',
}

export const news: NewsItem[] = [
  {
    title: 'Linnworks Health Check: A Practical Checklist',
    excerpt:
      'A practical Linnworks health check you can run in an hour: listings, orders, rules, shipping, data, apps and access, with a worked example and next steps.',
    href: pageHref(routes.linnworksHealthCheckAPracticalChecklist),
    bannerLines: ['Linnworks Health Check:', 'A Practical', 'Checklist'],
  },
  {
    title: 'Marketplace Expansion: What to Review Before Adding Another Channel',
    excerpt:
      'Adding a marketplace in Linnworks? What to review first: margin after fees, product data, integration, rules, despatch and stock, with a worked example.',
    href: pageHref(routes.marketplaceExpansionWhatToReviewBeforeAddingAnotherChannel),
    bannerLines: ['Marketplace Expansion:', 'What to Review Before', 'Adding Another Channel'],
  },
  {
    title: 'Building Management Reporting Around Linnworks Data',
    excerpt:
      'Monthly pack built by hand from exports? How to build management reporting on Linnworks data: margin by channel, stock health and figures you can trust.',
    href: pageHref(routes.buildingManagementReportingAroundLinnworksData),
    bannerLines: ['Building Management Reporting', 'Around', 'Linnworks Data'],
  },
]
