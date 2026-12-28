import { site } from './site'

/**
 * Every internal page; articles come from content/posts/. Paths match the live WordPress URLs, with a trailing slash.
 * Only /uk-e-invoicing/ is new: that page is a website of its own, https://ukeinvoice.co.uk/
 */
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
  dhlDeIntegration: '/linnworks/dhl-de-integration/',
  streamShippingIntegration: '/linnworks/stream-shipping-integration/',
  streamShippingAndPlanning: '/linnworks/stream-shipping-and-planning/',
  onScreenAutomation: '/linnworks/on-screen-automation/',
  changeDespatchDate: '/linnworks/change-despatch-date/',
  packageSplitter: '/linnworks/package-splitter/',
  runMacro: '/linnworks/run-macro/',
  renameSku: '/linnworks/rename-sku/',
  channelIntegrations: '/linnworks/channel-integrations/',
  bandcampChannelIntegration: '/linnworks/bandcamp-channel-integration/',
  ecwidChannelIntegration: '/linnworks/ecwid-channel-integration/',
  shopwareChannelIntegration: '/linnworks/shopware-channel-integration/',
  webflowIntegration: '/linnworks/webflow-integration/',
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
  ukEInvoicing: '/uk-e-invoicing/',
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
  missingPhoneNumberAndEmail: '/linnworks/missing-phone-number-and-email/',
  printShippingLabelAndSaveInFtp: '/linnworks/print-shipping-label-and-save-in-ftp/',
  assignPaymentMethodBySource: '/linnworks/assign-payment-method-by-source-and-sub-source/',
  shippingDeliveryNote: '/linnworks/shipping-delivery-note/',
  markOrderShippingLabelPrinted: '/linnworks/mark-order-process-shipping-label-printed/',
  autoArchiveInventory: '/linnworks/auto-archive-inventory/',
  reduceItemsDiscount: '/linnworks/reduce-items-discount/',
  iossNote: '/linnworks/ioss-note/',
  autoFileManifest: '/linnworks/auto-file-manifest/',
  amazonCustomisation: '/linnworks/amazon-customisation/',
  orderAddressCharacterReplacement: '/linnworks/order-address-character-replacement/',
  orderInvoicePrintingHistory: '/linnworks/order-invoice-printing-history/',
  salesBySubSourceChannels: '/linnworks/sales-by-sub-source-channels/',
  channelInventoryReportByLocation: '/linnworks/channel-inventory-report-by-location/',
  multiChannelPriceComparisonDescription: '/linnworks/multi-channel-price-comparison-description/',
  stockItemDimensionsAndPackaging: '/linnworks/stock-item-dimensions-and-packaging/',
  ebayOrdersWithItemDetails: '/linnworks/ebay-orders-with-item-details/',
  productCommodityCodes: '/linnworks/product-commodity-codes/',
  activeFbaInventoryAnalysis: '/linnworks/active-fba-inventory-analysis/',
  salesAnalysisOfProcessedOrders: '/linnworks/sales-analysis-of-processed-orders/',
  channelInventoryAggregationBySourceAndSubsources: '/linnworks/channel-inventory-aggregation-by-source-and-subsources/',
  ebayChannelLinkingReport: '/linnworks/ebay-channel-linking-report/',
  channelLinkingReport: '/linnworks/channel-linking-report/',
  skuDetailsSizeColourAndQuantity: '/linnworks/sku-details-size-colour-and-quantity/',
  fbaShipmentTaskDetails: '/linnworks/fba-shipment-task-details/',
  inventorySalesAnalysisByCategory: '/linnworks/inventory-sales-analysis-by-category/',
  skusWithInvalidBinRackInAisle: '/linnworks/skus-with-invalid-bin-rack-in-aisle/',
  retrieveLinkedSkusAndReplace: '/linnworks/retrieve-linked-skus-and-replace/',
  retrieveLinkedChannelSkus: '/linnworks/retrieve-linked-channel-skus/',
  docsOdooImplementation: '/docs/odoo-implementation/',
  docsOdooCustomization: '/docs/odoo-customization/',
  docsOdooIntegration: '/docs/odoo-integration/',
  docsOdooMigration: '/docs/odoo-migration/',
  docsOdooTrainingSupport: '/docs/odoo-training-support/',
  docsOdooConsulting: '/docs/odoo-consulting/',
} as const

export type RoutePath = (typeof routes)[keyof typeof routes]

/** Pages that already exist in this app. Add a route here when its page is built. */
const builtRoutes: readonly RoutePath[] = [
  routes.home,
  routes.aboutUs,
  routes.career,
  routes.linnworksDeveloperServices,
  routes.hireDeveloper,
  routes.macros,
  routes.hypershipAi,
  routes.customScripts,
  routes.shippingIntegrations,
  routes.onScreenAutomation,
  routes.channelIntegrations,
  routes.linnworks,
  routes.customizationApps,
  routes.linnworksOptimisationServices,
  routes.linnworksAutomationRulesEngine,
  routes.linnworksApiIntegration,
  routes.hyperstockAiHai,
  routes.linnworksAiAgent,
  routes.linnworksMcpServer,
  routes.hyperstockInventoryManagement,
  routes.revolutionizingInventoryManagement,
  routes.hyperlookForLinnworks,
  routes.amazonCustomInformationToNotes,
  routes.convertChannelNotesToExternalNotes,
  routes.activeAntsFulfilment,
  routes.hyperPosForLinnworks,
  routes.bandcampChannelIntegration,
  routes.ecwidChannelIntegration,
  routes.shopwareChannelIntegration,
  routes.webflowIntegration,
  routes.changeDespatchDate,
  routes.packageSplitter,
  routes.runMacro,
  routes.renameSku,
  routes.dhlDeIntegration,
  routes.streamShippingIntegration,
  routes.streamShippingAndPlanning,
  routes.orderInvoicePrintingHistory,
  routes.salesBySubSourceChannels,
  routes.channelInventoryReportByLocation,
  routes.multiChannelPriceComparisonDescription,
  routes.stockItemDimensionsAndPackaging,
  routes.ebayOrdersWithItemDetails,
  routes.productCommodityCodes,
  routes.activeFbaInventoryAnalysis,
  routes.salesAnalysisOfProcessedOrders,
  routes.channelInventoryAggregationBySourceAndSubsources,
  routes.ebayChannelLinkingReport,
  routes.channelLinkingReport,
  routes.skuDetailsSizeColourAndQuantity,
  routes.fbaShipmentTaskDetails,
  routes.inventorySalesAnalysisByCategory,
  routes.skusWithInvalidBinRackInAisle,
  routes.retrieveLinkedSkusAndReplace,
  routes.retrieveLinkedChannelSkus,
  routes.missingPhoneNumberAndEmail,
  routes.printShippingLabelAndSaveInFtp,
  routes.assignPaymentMethodBySource,
  routes.shippingDeliveryNote,
  routes.markOrderShippingLabelPrinted,
  routes.autoArchiveInventory,
  routes.reduceItemsDiscount,
  routes.iossNote,
  routes.autoFileManifest,
  routes.amazonCustomisation,
  routes.orderAddressCharacterReplacement,
  routes.odooPartner,
  routes.contactUs,
  routes.docsOdooImplementation,
  routes.docsOdooCustomization,
  routes.docsOdooIntegration,
  routes.docsOdooMigration,
  routes.docsOdooTrainingSupport,
  routes.docsOdooConsulting,
  routes.websiteDevelopment,
  routes.shopifyDevelopment,
  routes.magentoServices,
  routes.woocommerceDevelopment,
  routes.bigcommerce,
  routes.wordpressDevelopment,
  routes.linnworksEfficiencyAudit,
  routes.uaeEInvoicing,
  routes.ukEInvoicing,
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

/**
 * Requests for a Linnworks audit too: the part after # is the section with the form on the current WordPress site.
 * Change this before rishvi.co.uk moves to this project: the link would then point to its own page.
 */
export const auditFormUrl = `${site.url}${routes.linnworksEfficiencyAudit}#contact` as const
