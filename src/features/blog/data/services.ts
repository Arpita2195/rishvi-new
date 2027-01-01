import type { LinkedPage } from '@/shared/config/relatedPages'
import { routes } from '@/shared/config/routes'
import type { Post } from '@/shared/lib/content'

export const servicesHeading = 'Services for This Topic'

/** The services that fit every article of a section. */
const bySection: Record<string, readonly LinkedPage[]> = {
  odoo: [routes.odooPartner, routes.docsOdooIntegration],
  'odoo-vs-xero': [routes.odooPartner, routes.docsOdooMigration],
  'uae-e-invoicing': [routes.uaeEInvoicing, routes.odooPartner],
  'uk-e-invoicing': [routes.ukEInvoicing, routes.odooPartner],
  linnworks: [routes.linnworksEfficiencyAudit, routes.linnworksOptimisationServices],
}

/** Words in the address of an article and the service they stand for, the most exact first. */
const byWord: readonly [RegExp, LinkedPage][] = [
  [/report|analytics/, routes.linnworksReportingSql],
  [/api-integration/, routes.linnworksApiIntegration],
  [/rules/, routes.linnworksAutomationRulesEngine],
  [/virtual/, routes.virtualServices],
  [/shopify/, routes.shopifyDevelopment],
  [/magento/, routes.magentoServices],
  [/woocommerce/, routes.woocommerceDevelopment],
  [/bigcommerce/, routes.bigcommerce],
  [/wordpress/, routes.wordpressDevelopment],
  [/custom-software|software-development|chatgpt|ai-technology|artificial-intelligence-is-transforming|small-business-operations|workplace/, routes.softwareDevelopment],
  [/website/, routes.websiteDevelopment],
  [/seo|marketing|sales|sell|traffic|etsy|ebay|black-friday|conversion|video/, routes.digitalMarketing],
  [/customer|helpdesk|whatsapp/, routes.virtualServices],
  [/multi-channel|omnichannel|marketplace|channel-management|amazon|listings/, routes.channelIntegrations],
  [/shipping|deliver|logistics|fulfil|dropshipping|drop-shipping|order/, routes.shippingIntegrations],
  [/warehous|inventory|stock|picklist/, routes.hyperstockInventoryManagement],
  [/-ai-|^ai-|automation|automat/, routes.linnworksAiAgent],
]

/** Two services that fit an article. */
export function servicesOf({ section, slug }: Post): readonly LinkedPage[] {
  const words = byWord.filter(([word]) => word.test(slug)).map(([, page]) => page)
  const found = [...new Set(section === 'linnworks' || !bySection[section] ? words : [])]
  return [...new Set([...found, ...(bySection[section] ?? [routes.linnworks, routes.websiteDevelopment])])].slice(0, 2)
}
