import { routes, type RoutePath } from './routes'
import { site } from './site'

export interface NavLink {
  label: string
  href: RoutePath | `https://${string}`
}

export interface NavSubItem extends NavLink {
  /** Pages under this one; the header opens them with the arrow beside it. */
  children?: NavLink[]
  /** Shown in the strip at the bottom of a mega menu. */
  featured?: boolean
}

export interface NavItem extends NavLink {
  children?: NavSubItem[]
  /** How the dropdown is drawn on a desktop; a plain list when not set. */
  layout?: 'mega' | 'columns'
}

export const headerMenu: NavItem[] = [
  {
    label: 'About Us',
    href: routes.aboutUs,
    children: [
      { label: 'Portfolio', href: routes.portfolio },
      { label: 'Career', href: routes.career },
      { label: 'Linnworks Developer Services', href: routes.linnworksDeveloperServices },
      { label: 'Hire Developer', href: routes.hireDeveloper },
    ],
  },
  {
    label: 'Linnworks',
    href: routes.linnworks,
    layout: 'mega',
    children: [
      {
        label: 'Macros',
        href: routes.macros,
        children: [
          { label: 'Missing Phone Number and Email', href: routes.missingPhoneNumberAndEmail },
          { label: 'Print Shipping Label And Save In FTP', href: routes.printShippingLabelAndSaveInFtp },
          { label: 'Assign Payment Method By Source and Sub Source', href: routes.assignPaymentMethodBySource },
          { label: 'Shipping Delivery Note', href: routes.shippingDeliveryNote },
          { label: 'Mark Order Process Shipping Label Printed', href: routes.markOrderShippingLabelPrinted },
          { label: 'Auto Archive Inventory', href: routes.autoArchiveInventory },
          { label: 'Reduce Item’s Discount', href: routes.reduceItemsDiscount },
          { label: 'IOSS Note', href: routes.iossNote },
          { label: 'Auto File Manifest', href: routes.autoFileManifest },
          { label: 'Amazon Customisation', href: routes.amazonCustomisation },
          { label: 'Order Address Character Replacement', href: routes.orderAddressCharacterReplacement },
          { label: 'HyperShip AI', href: routes.hypershipAi },
        ],
      },
      {
        label: 'Custom Scripts',
        href: routes.customScripts,
        children: [
          { label: 'Order Invoice Printing History', href: routes.orderInvoicePrintingHistory },
          { label: 'Sales By Sub Source Channels', href: routes.salesBySubSourceChannels },
          { label: 'Channel Inventory Report by Location', href: routes.channelInventoryReportByLocation },
          { label: 'Multi-Channel Price Comparison Description', href: routes.multiChannelPriceComparisonDescription },
          { label: 'Stock Item Dimensions and Packaging', href: routes.stockItemDimensionsAndPackaging },
          { label: 'Ebay Orders with Item Details', href: routes.ebayOrdersWithItemDetails },
          { label: 'Product Commodity Codes', href: routes.productCommodityCodes },
          { label: 'Active FBA Inventory Analysis', href: routes.activeFbaInventoryAnalysis },
          { label: 'Sales Analysis of Processed Orders', href: routes.salesAnalysisOfProcessedOrders },
          { label: 'Channel Inventory Aggregation by Source and Subsources', href: routes.channelInventoryAggregationBySourceAndSubsources },
          { label: 'Ebay Channel Linking Report', href: routes.ebayChannelLinkingReport },
          { label: 'Channel Linking Report', href: routes.channelLinkingReport },
          { label: 'SKU Details: Size, Colour, and Quantity', href: routes.skuDetailsSizeColourAndQuantity },
          { label: 'FBA Shipment Task Details', href: routes.fbaShipmentTaskDetails },
          { label: 'Inventory Sales Analysis by Category', href: routes.inventorySalesAnalysisByCategory },
          { label: 'SKUs with Invalid Bin Rack in Aisle', href: routes.skusWithInvalidBinRackInAisle },
          { label: 'Retrieve Linked SKUs and Replace', href: routes.retrieveLinkedSkusAndReplace },
          { label: 'Retrieve Linked Channel SKUs', href: routes.retrieveLinkedChannelSkus },
        ],
      },
      {
        label: 'Shipping Integrations',
        href: routes.shippingIntegrations,
        children: [
          { label: 'DHL DE Integration', href: routes.dhlDeIntegration },
          { label: 'Stream Integration', href: routes.streamShippingIntegration },
          { label: 'Stream Shipping and Planning', href: routes.streamShippingAndPlanning },
        ],
      },
      {
        label: 'On Screen Automation',
        href: routes.onScreenAutomation,
        children: [
          { label: 'Change Despatch Date', href: routes.changeDespatchDate },
          { label: 'Package Splitter', href: routes.packageSplitter },
          { label: 'Run Macro', href: routes.runMacro },
          { label: 'Rename SKU', href: routes.renameSku },
        ],
      },
      {
        label: 'Channel Integrations',
        href: routes.channelIntegrations,
        children: [
          { label: 'Bandcamp Channel Integration', href: routes.bandcampChannelIntegration },
          { label: 'Ecwid Channel Integration', href: routes.ecwidChannelIntegration },
          { label: 'Shopware Channel Integration', href: routes.shopwareChannelIntegration },
          { label: 'Webflow Integration', href: routes.webflowIntegration },
        ],
      },
      { label: 'Customization Apps', href: routes.customizationApps },
      { label: 'HyperStock Inventory Management', href: routes.hyperstockInventoryManagement },
      {
        label: 'Revolutionizing Inventory Management',
        href: routes.revolutionizingInventoryManagement,
      },
      { label: 'HyperLook For Linnworks', href: routes.hyperlookForLinnworks },
      { label: 'Amazon Custom Information to Notes', href: routes.amazonCustomInformationToNotes },
      {
        label: 'Convert Channel Notes to External Notes',
        href: routes.convertChannelNotesToExternalNotes,
      },
      { label: 'Active Ants Fulfilment', href: routes.activeAntsFulfilment },
      { label: 'Hyper POS for Linnworks', href: routes.hyperPosForLinnworks },
      { label: 'Volumetric Package Automation', href: routes.volumetricPackage },
      { label: 'Linnworks Optimisation Services', href: routes.linnworksOptimisationServices },
      {
        label: 'Linnworks Automation & Rules Engine',
        href: routes.linnworksAutomationRulesEngine,
      },
      { label: 'Linnworks Reporting & SQL', href: routes.linnworksReportingSql },
      { label: 'Hyperstock AI (HAI)', href: routes.hyperstockAiHai, featured: true },
      { label: 'Linnworks AI Agent', href: routes.linnworksAiAgent, featured: true },
      { label: 'Linnworks MCP Server', href: routes.linnworksMcpServer, featured: true },
      { label: 'Linnworks API integration', href: routes.linnworksApiIntegration, featured: true },
      { label: 'Linnworks Efficiency Audit', href: routes.linnworksEfficiencyAudit, featured: true },
    ],
  },
  {
    label: 'Website Development',
    href: routes.websiteDevelopment,
    children: [
      { label: 'Shopify Development', href: routes.shopifyDevelopment },
      { label: 'Magento Services', href: routes.magentoServices },
      { label: 'WooCommerce Development', href: routes.woocommerceDevelopment },
      { label: 'BigCommerce', href: routes.bigcommerce },
      { label: 'WordPress Development', href: routes.wordpressDevelopment },
    ],
  },
  {
    label: 'Services',
    href: routes.services,
    layout: 'columns',
    children: [
      {
        label: 'Power Automate',
        href: routes.powerAutomate,
        children: [
          { label: 'Power AI', href: routes.powerAi },
          { label: 'Power Build', href: routes.powerBuild },
          { label: 'Power Govern', href: routes.powerGovern },
          { label: 'Power Migrate', href: routes.powerMigrate },
          { label: 'Power Setup', href: routes.powerSetup },
        ],
      },
      { label: 'Software Development', href: routes.softwareDevelopment },
      { label: 'Digital Marketing', href: routes.digitalMarketing },
      { label: 'Virtual Services', href: routes.virtualServices },
      { label: 'Multichannel Solutions', href: routes.multichannelSolutions },
    ],
  },
  { label: 'Odoo Partner', href: routes.odooPartner },
  { label: 'Contact Us', href: routes.contactUs },
  {
    label: 'E-Invoicing',
    href: routes.uaeEInvoicing,
    children: [
      { label: 'UAE E-Invoicing', href: routes.uaeEInvoicing },
      { label: 'UK E-Invoicing', href: routes.ukEInvoicing },
    ],
  },
]

export const networkSites = [
  {
    name: 'Rishvi Hyper Commerce',
    href: routes.home,
    logo: { src: '/uploads/rishvi-3d-tile.webp', width: 704, height: 151 },
  },
  {
    name: 'Hyperstock',
    href: 'https://hyperstock.app/',
    logo: { src: '/uploads/hyperstock-circle.webp', width: 165, height: 165 },
  },
  {
    name: 'Linnworks Custom',
    href: site.linnworksCustomUrl,
    logo: { src: '/uploads/linnworkscustom-circle.webp', width: 165, height: 165 },
  },
  {
    name: 'Effective Accountancy',
    href: 'https://effectiveaccountancy.com/',
    logo: { src: '/uploads/effective-accountancy.webp', width: 165, height: 165 },
  },
]

export const footerMenus: { title: string; links: NavLink[] }[] = [
  {
    title: 'Quick Links',
    links: [
      { label: 'About Us', href: routes.aboutUs },
      { label: 'Services', href: routes.services },
      { label: 'Portfolio', href: routes.portfolio },
      { label: 'Blogs', href: routes.blog },
      { label: 'Contact Us', href: routes.contactUs },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Linnworks Implementation', href: routes.linnworks },
      { label: 'Odoo Development', href: routes.odooPartner },
      { label: 'Website Development', href: routes.websiteDevelopment },
      { label: 'Our Documentation', href: routes.docs },
    ],
  },
]

export const legalLinks: NavLink[] = [
  { label: 'Privacy Policy', href: routes.privacyPolicy },
  { label: 'Terms & Conditions', href: routes.termsConditions },
  { label: 'Cookie Policy', href: routes.cookiePolicy },
  { label: 'Data Processing Agreement', href: routes.dataProcessingAgreement },
]
