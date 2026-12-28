import { site } from './site'

/** Every internal page. Paths match the live WordPress URLs, with a trailing slash. */
export const routes = {
  home: '/',
  aboutUs: '/about-us/',
  career: '/career/',
  linnworksDeveloperServices: '/linnworks-developer-services/',
  hireDeveloper: '/hire-developer/',
  linnworks: '/linnworks/',
  macros: '/linnworks/macros/',
  customScripts: '/linnworks/custom-scripts/',
  shippingIntegrations: '/linnworks/shipping-integrations/',
  onScreenAutomation: '/linnworks/on-screen-automation/',
  channelIntegrations: '/linnworks/channel-integrations/',
  customizationApps: '/linnworks/customization-apps/',
  hyperstockInventoryManagement: '/linnworks/hyperstock-inventory-management/',
  revolutionizingInventoryManagement: '/linnworks/revolutionizing-inventory-management/',
  hyperlookForLinnworks: '/linnworks/hyperlook-for-linnworks/',
  amazonCustomInformationToNotes: '/linnworks/amazon-custom-information-to-notes/',
  convertChannelNotesToExternalNotes: '/linnworks/convert-channel-notes-to-external-notes/',
  activeAntsFulfilment: '/linnworks/active-ants-fulfilment/',
  hyperPosForLinnworks: '/linnworks/hyper-pos-for-linnworks/',
  linnworksEfficiencyAudit: '/linnworks-efficiency-audit/',
  linnworksOptimisationServices: '/linnworks-optimisation-services/',
  linnworksAutomationRulesEngine: '/linnworks-automation-rules-engine/',
  linnworksApiIntegration: '/linnworks-api-integration/',
  hyperstockAiHai: '/linnworks/hyperstock-ai-hai/',
  linnworksAiAgent: '/linnworks/linnworks-ai-agent/',
  linnworksMcpServer: '/linnworks/linnworks-mcp-server/',
  websiteDevelopment: '/website-development/',
  shopifyDevelopment: '/shopify-development/',
  magentoServices: '/magento-services/',
  woocommerceDevelopment: '/woocommerce-development/',
  bigcommerce: '/bigcommerce/',
  wordpressDevelopment: '/wordpress-development/',
  services: '/services/',
  powerAutomate: '/power-automate/',
  softwareDevelopment: '/software-development/',
  digitalMarketing: '/digital-marketing/',
  virtualServices: '/virtual-services/',
  multichannelSolutions: '/multichannel-solutions/',
  odooPartner: '/odoo-partner/',
  contactUs: '/contact-us/',
  uaeEInvoicing: '/uae-e-invoicing/',
  linnworksTechnicalSupport: '/linnworks-technical-support/',
  linnacademy2025: '/linnacademy-2025/',
  portfolio: '/portfolio/',
  blog: '/blog/',
  docs: '/docs/',
  privacyPolicy: '/privacy-policy/',
  termsConditions: '/terms-conditions/',
  cookiePolicy: '/cookie-policy/',
  dataProcessingAgreement: '/data-processing-agreement/',
  businessConsultation: '/business-consultation/',
  hypershipAi: '/linnworks/hypership-ai/',
  linnworksHealthCheckAPracticalChecklist: '/linnworks/linnworks-health-check-a-practical-checklist/',
  marketplaceExpansionWhatToReviewBeforeAddingAnotherChannel:
    '/linnworks/marketplace-expansion-what-to-review-before-adding-another-channel/',
  buildingManagementReportingAroundLinnworksData:
    '/linnworks/building-management-reporting-around-linnworks-data/',
  docsOdooImplementation: '/docs/odoo-implementation/',
  docsOdooCustomization: '/docs/odoo-customization/',
  docsOdooIntegration: '/docs/odoo-integration/',
  docsOdooMigration: '/docs/odoo-migration/',
  docsOdooTrainingSupport: '/docs/odoo-training-support/',
  docsOdooConsulting: '/docs/odoo-consulting/',
  howToManageManufacturingOperationsEfficientlyUsingOdooMrp:
    '/odoo/how-to-manage-manufacturing-operations-efficiently-using-odoo-mrp/',
  howToAutomateYourSalesFunnelInOdooCrmUsingEmailWorkflows:
    '/odoo/how-to-automate-your-sales-funnel-in-odoo-crm-using-email-workflows/',
  howToConnectOdooErpWithPowerBiForAdvancedBusinessAnalytics:
    '/odoo/how-to-connect-odoo-erp-with-power-bi-for-advanced-business-analytics/',
} as const

export type RoutePath = (typeof routes)[keyof typeof routes]

/** Pages that already exist in this app. Add a route here when its page is built. */
const builtRoutes: readonly RoutePath[] = [
  routes.home,
  routes.aboutUs,
  routes.career,
  routes.linnworksDeveloperServices,
  routes.hireDeveloper,
  routes.odooPartner,
  routes.contactUs,
]

/** Link to a page: inside this app once it is built, on the live site until then. */
export function pageHref(path: RoutePath): string {
  return builtRoutes.includes(path) ? path : site.url + path
}

/** Same as pageHref, but passes full external URLs through unchanged. */
export function linkHref(href: RoutePath | `https://${string}`): string {
  return href.startsWith('https://') ? href : pageHref(href as RoutePath)
}

/**
 * Job applications still use the form on the current WordPress site.
 * The part after # brings the sentence above the form into view, or its first field in older browsers.
 * Change this before rishvi.co.uk moves to this project: the link would then point to its own page.
 */
export const applicationFormUrl =
  `${site.url}${routes.career}#form-field-name:~:text=Please%20fill%20out%20the%20form%20below` as const

/**
 * Messages also still go through the form on the current WordPress site. The part after # brings the
 * middle of the form into view: its heading cannot be used, it is still invisible when the browser looks for it.
 * Change this before rishvi.co.uk moves to this project: the link would then point to its own page.
 */
export const contactFormUrl =
  `${site.url}${routes.contactUs}#form-field-name:~:text=Phone%20Number` as const
