import { bigcommerce } from './data/bigcommerce'
import { businessConsultation } from './data/business-consultation'
import { digitalMarketing } from './data/digital-marketing'
import { linnacademy2025 } from './data/linnacademy-2025'
import { linnworksEfficiencyAudit } from './data/linnworks-efficiency-audit'
import { linnworksReportingSql } from './data/linnworks-reporting-sql'
import { magentoServices } from './data/magento-services'
import { multichannelSolutions } from './data/multichannel-solutions'
import { powerAi } from './data/power-ai'
import { powerAutomate } from './data/power-automate'
import { powerBuild } from './data/power-build'
import { powerGovern } from './data/power-govern'
import { powerMigrate } from './data/power-migrate'
import { powerSetup } from './data/power-setup'
import { services } from './data/services'
import { shopifyDevelopment } from './data/shopify-development'
import { softwareDevelopment } from './data/software-development'
import { uaeEInvoicing } from './data/uae-e-invoicing'
import { ukEInvoicing } from './data/uk-e-invoicing'
import { virtualServices } from './data/virtual-services'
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
  services,
  powerAutomate,
  powerAi,
  powerBuild,
  powerGovern,
  powerMigrate,
  powerSetup,
  softwareDevelopment,
  digitalMarketing,
  virtualServices,
  multichannelSolutions,
  linnworksReportingSql,
  businessConsultation,
  linnacademy2025,
]

/** /shopify-development/ as "shopify-development". */
const slugOf = ({ path }: MarketingPage) => path.replaceAll('/', '')

export const marketingPageSlugs = pages.map(slugOf)

export const getMarketingPage = (slug: string) => pages.find(page => slugOf(page) === slug)
