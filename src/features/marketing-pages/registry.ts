import { bigcommerce } from './data/bigcommerce'
import { linnworksEfficiencyAudit } from './data/linnworks-efficiency-audit'
import { magentoServices } from './data/magento-services'
import { shopifyDevelopment } from './data/shopify-development'
import { uaeEInvoicing } from './data/uae-e-invoicing'
import { ukEInvoicing } from './data/uk-e-invoicing'
import { websiteDevelopment } from './data/website-development'
import { woocommerceDevelopment } from './data/woocommerce-development'
import { wordpressDevelopment } from './data/wordpress-development'
import type { MarketingPage } from './marketing-pages.types'

const pages: readonly MarketingPage[] = [
  websiteDevelopment,
  shopifyDevelopment,
  magentoServices,
  woocommerceDevelopment,
  bigcommerce,
  wordpressDevelopment,
  linnworksEfficiencyAudit,
  uaeEInvoicing,
  ukEInvoicing,
]

/** /shopify-development/ as "shopify-development". */
const slugOf = ({ path }: MarketingPage) => path.replaceAll('/', '')

export const marketingPageSlugs = pages.map(slugOf)

export const getMarketingPage = (slug: string) => pages.find(page => slugOf(page) === slug)
