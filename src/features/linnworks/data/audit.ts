import type { Feature, Picture } from '../linnworks.types'

const picture = (name: string, width: number, height: number, alt: string): Picture => ({
  src: `/linnworks/efficiency-audit/${name}.webp`,
  width,
  height,
  alt,
})
const card = (title: string, text: string): Feature => ({ title, points: [text] })

/** As on rishvi.co.uk/linnworks-efficiency-audit/ */
export const audit = {
  meta: {
    title: 'Free Linnworks Efficiency Audit',
    description:
      "Get a free 30-minute Linnworks Efficiency Audit from a Certified Partner with 13+ years' experience. Uncover automation, integration and workflow opportunities.",
  },
  intro: {
    kicker: 'Linnworks Efficiency Audit',
    heading: 'Is Your Linnworks Setup Helping You Scale Or Quietly Slowing You Down?',
    text: 'users reduce manual work, automate workflows, build custom scripts and streamline marketplace operations. Book a free Linnworks Efficiency Audit and find out exactly where your setup could save time and money.',
    action: { label: 'Speak to a Linnworks Specialist', href: 'https://linnworkscustom.com/contact' },
    images: [picture('laptop', 1280, 720, 'Reviewing performance data on a laptop')],
    badges: [
      'Linnworks Certified Partner',
      '13+ Years Linnworks Expertise',
      'ISO/IEC 27001:2022 Certified',
      '550+ E-Commerce Businesses Supported',
    ],
  },
  problems: {
    heading: 'Most Linnworks Problems Are Not Platform Problems They Are Setup, Workflow and Automation Problems',
    lead: [
      'Many growing e-commerce businesses rely on Linnworks every day, but their setup often becomes inefficient as order volume, marketplaces, SKUs, warehouses and fulfilment processes increase.',
      'If you recognise any of the following, your Linnworks setup may need a review:',
    ],
    points: [
      'Staff repeating tasks that should be automated',
      'Order processing taking longer than it should',
      'Reporting gaps that require manual spreadsheet work',
      'Inventory rules that no longer match how your business operates',
      'Shipping and fulfilment steps being managed outside Linnworks',
      'Channel-specific exceptions creating unnecessary daily admin',
      'Workflows that made sense at 500 orders/week but now restrict growth at 3,000+',
    ],
    after:
      'The result is simple: the business keeps running but with more time, more manual effort and more avoidable cost than necessary.',
    images: [picture('charts', 1000, 667, 'Reviewing performance charts on a laptop')],
  },
  review: {
    heading: 'What You Get in the Free Linnworks Efficiency Audit',
    lead: 'A practical, no-obligation review for active Linnworks users who want to reduce operational friction and identify automation opportunities.',
    items: [
      card('Workflow Review', 'We assess how orders, inventory, reporting and fulfilment currently move through your Linnworks setup and where the friction points are.'),
      card('Automation Opportunity Check', 'We identify repetitive tasks that could be handled through macros, custom scripts, rules or integrations so your team spends less time on admin.'),
      card('Custom Script and Reporting Review', 'We look for reporting gaps where SQL custom scripts or dashboards could provide better visibility across orders, stock and channel performance.'),
      card('Shipping and Integration Review', 'We assess whether your shipping carriers, sales channels, accounting tools or third-party systems are creating avoidable manual work inside Linnworks.'),
      card('AI Integration Opportunity Check', 'We identify where AI-assisted tools could connect into your Linnworks workflows for smarter demand forecasting, order routing and anomaly detection.'),
      card('Priority Recommendations', 'You receive a clear, practical summary of the highest-impact improvements to consider first with no obligation to proceed.'),
      card('Inventory Management Review', 'We assess how your stock levels, replenishment rules and inventory logic are configured across locations and channels identifying where overselling, stockouts or manual adjustments are creating unnecessary risk and operational overhead.'),
      card('Channel Integration Review', 'We review how your sales channels, including Amazon, eBay, Shopify and others are connected and synced within Linnworks, highlighting gaps where data inconsistencies, listing errors or manual updates between channels are slowing your team down.'),
    ],
  },
  note: 'No obligation. This audit is designed to identify practical Linnworks improvement opportunities before any paid work is discussed.',
  services: {
    kicker: 'Linnworks Services',
    heading: 'Our Linnworks Services',
    lead: 'From quick wins to deep customisation we build solutions around how your business actually operates.',
    items: [
      card('Custom Workflows', 'We design and implement Linnworks workflows tailored to your order volumes, channels, warehouse setup and fulfilment requirements.'),
      card('SQL Custom Scripts', 'We build custom SQL scripts and queries to automate reporting, surface operational insights and replace manual spreadsheet work.'),
      card('Macros and Automation', 'We create Linnworks macros to automate repetitive order processing tasks, reduce human error and speed up daily operations.'),
      card('Shipping Integrations', 'We build direct shipping carrier integrations into Linnworks, including DHL, Stream and custom carriers reducing manual label generation and tracking steps.'),
      card('Channel and Third-Party Integrations', 'We connect Linnworks to your sales channels, accounting systems, logistics providers and internal tools to remove manual data entry across your operation.'),
      card('Rules Engine Customisation', 'We configure and refine your Linnworks Rules Engine so it reflects how your business actually operates automating decisions and exceptions instead of leaving staff to handle them manually.'),
      card('AI-Assisted Workflow Integration', 'We integrate AI-powered tools into your Linnworks environment for demand forecasting, intelligent order routing and automated operational reporting.'),
      card('Linnworks Customisation Apps', 'We develop custom Linnworks apps and extensions through linnworkscustom.com to extend platform functionality beyond the standard feature set.'),
      card('Warehouse & Inventory Management', 'We help you gain deeper visibility over stock levels and prevent shortages, using tools like HyperStock and HyperLook for Linnworks to keep your warehouse workflow accurate and efficient.'),
      card('ERP & Accounting Integrations', 'We connect Linnworks to the accounting and ERP systems you already use (Xero / Sage / QuickBooks / other) so orders, stock and invoices flow through without manual re-entry.'),
      card('Ongoing Support', "Ongoing Linnworks Support Once your setup is optimised, we don't disappear we offer retainer or ad hoc support to keep everything running smoothly as your business and order volume grow."),
    ],
  },
  why: {
    kicker: 'Why Us',
    heading: 'Why E-Commerce Retailers Choose Rishvi',
    points: [
      '13+ Years of Linnworks Expertise',
      'Linnworks Certified Partner',
      'Built for Growing Retailers',
      'Technical Depth',
      'ISO/IEC 27001:2022 Certified',
      'Part of a Wider E-Commerce Ecosystem',
      'Ongoing Support, Not Just One-Off Projects',
    ],
    images: [picture('dashboards', 828, 620, 'Analytics dashboards on a laptop and smartphone')],
  },
  comparison: {
    heading: 'What Optimised Linnworks Setups Deliver',
    rows: [
      { before: 'Manual order routing by staff', after: 'Fully automated order routing rules' },
      { before: 'Hours spent on manual reporting', after: 'Custom SQL scripts generating reports automatically' },
      { before: 'Shipping labels created manually', after: 'Direct carrier integration with automated label generation' },
      { before: 'Inefficient workflows slowing dispatch', after: 'Streamlined workflows reducing processing time by 60-70%' },
      { before: 'Staff managing exceptions by hand', after: 'Macro automation handling exceptions automatically' },
      { before: 'No visibility across channels', after: 'Custom dashboards showing real-time channel performance' },
    ],
  },
  faq: { kicker: 'FAQ’s', heading: 'Frequently Asked Questions' },
  questions: [
    { title: 'Is the audit really free?', text: 'Yes, completely. The audit is designed to give you clarity on where your Linnworks setup could be improved. If there is a clear opportunity for Rishvi to support you further, we can discuss next steps after the audit with no pressure.' },
    { title: 'Do you need access to our Linnworks account?', text: 'Not at the first stage. We begin with a conversation about your workflows, challenges, channels and current setup. If a deeper technical review is needed, we agree access requirements with you separately.' },
    { title: 'Is this only for large retailers?', text: 'No. We work with businesses at all stages of growth. If you are actively using Linnworks and want to reduce manual work, improve reporting or streamline operations, the audit is relevant for you.' },
    { title: 'What Linnworks services do you provide?', text: 'We provide custom workflows, SQL scripts, macros, on-screen automation, shipping integrations, channel integrations, AI-assisted workflow tools and Linnworks customisation apps.' },
    { title: 'What happens after I submit the form?', text: 'A member of the Rishvi team will review your enquiry, contact you to understand your current setup, and arrange the audit call at a time that suits you.' },
    { title: 'How long has Rishvi been working with Linnworks?', text: 'Over 13 years. We have supported more than 550 e-commerce businesses and built over 850 custom SQL scripts during that time.' },
  ],
  request: {
    heading: 'Request Your Free Linnworks Efficiency Audit',
    topics: [
      'Order processing / workflow',
      'Inventory management',
      'Custom scripts / reporting',
      'Shipping integration',
      'Channel integration',
      'Macros / on-screen automation',
      'AI workflow integration',
      'Not sure yet',
    ],
    image: picture('team', 1000, 1000, 'Team joining hands to celebrate success'),
  },
}
