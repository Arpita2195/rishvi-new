import { routes, type RoutePath } from './routes'
import { site } from './site'

export interface NavLink {
  label: string
  href: RoutePath | `https://${string}`
}

export interface NavItem extends NavLink {
  children?: NavLink[]
}

export const headerMenu: NavItem[] = [
  {
    label: 'About Us',
    href: routes.aboutUs,
    children: [
      { label: 'Career', href: routes.career },
      { label: 'Linnworks Developer Services', href: routes.linnworksDeveloperServices },
      { label: 'Hire Developer', href: routes.hireDeveloper },
    ],
  },
  {
    label: 'Linnworks',
    href: routes.linnworks,
    children: [
      { label: 'Macros', href: routes.macros },
      { label: 'Custom Scripts', href: routes.customScripts },
      { label: 'Shipping Integrations', href: routes.shippingIntegrations },
      { label: 'On Screen Automation', href: routes.onScreenAutomation },
      { label: 'Channel Integrations', href: routes.channelIntegrations },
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
      { label: 'Linnworks Efficiency Audit', href: routes.linnworksEfficiencyAudit },
      { label: 'Linnworks Optimisation Services', href: routes.linnworksOptimisationServices },
      {
        label: 'Linnworks Automation & Rules Engine',
        href: routes.linnworksAutomationRulesEngine,
      },
      { label: 'Linnworks API integration', href: routes.linnworksApiIntegration },
      { label: 'Hyperstock AI (HAI)', href: routes.hyperstockAiHai },
      { label: 'Linnworks AI Agent', href: routes.linnworksAiAgent },
      { label: 'Linnworks MCP Server', href: routes.linnworksMcpServer },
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
    children: [
      { label: 'Power Automate', href: routes.powerAutomate },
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
      { label: 'UK E-Invoicing', href: 'https://ukeinvoice.co.uk/' },
    ],
  },
]

export const networkSites = [
  {
    name: 'Rishvi Hyper Commerce',
    href: site.url,
    logo: { src: '/uploads/rishvi-3d-tile.png', width: 704, height: 151 },
  },
  {
    name: 'Hyperstock',
    href: 'https://hyperstock.app/',
    logo: { src: '/uploads/hyperstock-circle.png', width: 165, height: 165 },
  },
  {
    name: 'Linnworks Custom',
    href: 'https://linnworkscustom.com/',
    logo: { src: '/uploads/linnworkscustom-circle.png', width: 165, height: 165 },
  },
  {
    name: 'Effective Accountancy',
    href: 'https://effectiveaccountancy.com/',
    logo: { src: '/uploads/effective-accountancy.png', width: 165, height: 165 },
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
