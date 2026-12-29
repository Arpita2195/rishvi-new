import { auditFormUrl, routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const linnworksEfficiencyAudit: MarketingPage = {
  path: routes.linnworksEfficiencyAudit,
  seoTitle: 'Free Linnworks Efficiency Audit',
  description:
    "Get a free 30-minute Linnworks Efficiency Audit from a Certified Partner with 13+ years' experience. Uncover automation, integration and workflow opportunities.",
  title: 'Linnworks Efficiency Audit',
  blocks: [
    {
      type: 'split',
      kicker: 'Linnworks Efficiency Audit',
      heading: 'Is Your Linnworks Setup Helping You Scale Or Quietly Slowing You Down?',
      paragraphs: [
        'Rishvi Ltd helps [Linnworks](/linnworks/) users reduce manual work, automate workflows, build custom scripts and streamline marketplace operations. Book a free Linnworks Efficiency Audit and find out exactly where your setup could save time and money.',
      ],
      button: { label: 'Speak to a Linnworks Specialist', href: 'https://linnworkscustom.com/contact' },
      facts: [
        'Linnworks Certified Partner',
        '13+ Years Linnworks Expertise',
        'ISO/IEC 27001:2022 Certified',
        '550+ E-Commerce Businesses Supported',
      ],
      drawing: 'audit',
    },
    {
      type: 'signs',
      drawing: 'jammed',
      heading: 'Most Linnworks Problems Are Not Platform Problems They Are Setup, Workflow and Automation Problems',
      lead: 'Many growing e-commerce businesses rely on Linnworks every day, but their setup often becomes inefficient as order volume, marketplaces, SKUs, warehouses and fulfilment processes increase.',
      question: 'If you recognise any of the following, your Linnworks setup may need a review:',
      items: [
        'Staff repeating tasks that should be automated',
        'Order processing taking longer than it should',
        'Reporting gaps that require manual spreadsheet work',
        'Inventory rules that no longer match how your business operates',
        'Shipping and fulfilment steps being managed outside Linnworks',
        'Channel-specific exceptions creating unnecessary daily admin',
        'Workflows that made sense at 500 orders/week but now restrict growth at 3,000+',
      ],
      result:
        'The result is simple: the business keeps running but with more time, more manual effort and more avoidable cost than necessary.',
    },
    {
      type: 'report',
      heading: 'What You Get in the Free Linnworks Efficiency Audit',
      lead: 'A practical, no-obligation review for active Linnworks users who want to reduce operational friction and identify automation opportunities.',
      items: [
        {
          title: 'Workflow Review',
          text: 'We assess how orders, inventory, reporting and fulfilment currently move through your Linnworks setup and where the friction points are.',
        },
        {
          title: 'Automation Opportunity Check',
          text: 'We identify repetitive tasks that could be handled through macros, custom scripts, rules or integrations so your team spends less time on admin.',
        },
        {
          title: 'Custom Script and Reporting Review',
          text: 'We look for reporting gaps where SQL custom scripts or dashboards could provide better visibility across orders, stock and channel performance.',
        },
        {
          title: 'Shipping and Integration Review',
          text: 'We assess whether your shipping carriers, sales channels, accounting tools or third-party systems are creating avoidable manual work inside Linnworks.',
        },
        {
          title: 'AI Integration Opportunity Check',
          text: 'We identify where AI-assisted tools could connect into your Linnworks workflows for smarter demand forecasting, order routing and anomaly detection.',
        },
        {
          title: 'Priority Recommendations',
          text: 'You receive a clear, practical summary of the highest-impact improvements to consider first with no obligation to proceed.',
        },
        {
          title: 'Inventory Management Review',
          text: 'We assess how your stock levels, replenishment rules and inventory logic are configured across locations and channels identifying where overselling, stockouts or manual adjustments are creating unnecessary risk and operational overhead.',
        },
        {
          title: 'Channel Integration Review',
          text: 'We review how your sales channels, including Amazon, eBay, Shopify and others are connected and synced within Linnworks, highlighting gaps where data inconsistencies, listing errors or manual updates between channels are slowing your team down.',
        },
      ],
      button: { label: 'Request My Free Audit', href: '#contact' },
      note: 'No obligation. This audit is designed to identify practical Linnworks improvement opportunities before any paid work is discussed.',
    },
    { type: 'stats' },
    {
      type: 'services',
      kicker: 'Linnworks Services',
      heading: 'Our Linnworks Services',
      lead: 'From quick wins to deep customisation we build solutions around how your business actually operates.',
      items: [
        {
          title: 'Custom Workflows',
          text: 'We design and implement Linnworks workflows tailored to your order volumes, channels, warehouse setup and fulfilment requirements.',
          drawing: 'workflow',
        },
        {
          title: 'SQL Custom Scripts',
          text: 'We build custom SQL scripts and queries to automate reporting, surface operational insights and replace manual spreadsheet work.',
          drawing: 'sql',
        },
        {
          title: 'Macros and Automation',
          text: 'We create Linnworks macros to automate repetitive order processing tasks, reduce human error and speed up daily operations.',
          drawing: 'macro',
        },
        {
          title: 'Shipping Integrations',
          text: 'We build direct shipping carrier integrations into Linnworks, including DHL, Stream and custom carriers reducing manual label generation and tracking steps.',
          drawing: 'label',
        },
        {
          title: 'Channel and Third-Party Integrations',
          text: 'We connect Linnworks to your sales channels, accounting systems, logistics providers and internal tools to remove manual data entry across your operation.',
          drawing: 'connected',
        },
        {
          title: 'Rules Engine Customisation',
          text: 'We configure and refine your Linnworks Rules Engine so it reflects how your business actually operates automating decisions and exceptions instead of leaving staff to handle them manually.',
          drawing: 'rules',
        },
        {
          title: 'AI-Assisted Workflow Integration',
          text: 'We integrate AI-powered tools into your Linnworks environment for demand forecasting, intelligent order routing and automated operational reporting.',
          drawing: 'forecast',
        },
        {
          title: 'Linnworks Customisation Apps',
          text: 'We develop custom Linnworks apps and extensions through linnworkscustom.com to extend platform functionality beyond the standard feature set.',
          drawing: 'apps',
        },
        {
          title: 'Warehouse & Inventory Management',
          text: 'We help you gain deeper visibility over stock levels and prevent shortages, using tools like HyperStock and HyperLook for Linnworks to keep your warehouse workflow accurate and efficient.',
          drawing: 'shelves',
        },
        {
          title: 'ERP & Accounting Integrations',
          text: 'We connect Linnworks to the accounting and ERP systems you already use (Xero / Sage / QuickBooks / other) so orders, stock and invoices flow through without manual re-entry.',
          drawing: 'ledger',
        },
        {
          title: 'Ongoing Support',
          text: "Ongoing Linnworks Support Once your setup is optimised, we don't disappear we offer retainer or ad hoc support to keep everything running smoothly as your business and order volume grow.",
          drawing: 'ongoing',
        },
      ],
    },
    {
      type: 'split',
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
      drawing: 'team',
      flip: true,
    },
    {
      type: 'compare',
      heading: 'What Optimised Linnworks Setups Deliver',
      before: 'Before Optimisation',
      after: 'After Optimisation',
      rows: [
        ['Manual order routing by staff', 'Fully automated order routing rules'],
        ['Hours spent on manual reporting', 'Custom SQL scripts generating reports automatically'],
        ['Shipping labels created manually', 'Direct carrier integration with automated label generation'],
        ['Inefficient workflows slowing dispatch', 'Streamlined workflows reducing processing time by 60-70%'],
        ['Staff managing exceptions by hand', 'Macro automation handling exceptions automatically'],
        ['No visibility across channels', 'Custom dashboards showing real-time channel performance'],
      ],
    },
    {
      type: 'faq',
      intro: { kicker: "FAQ's", heading: 'Frequently Asked Questions' },
      who: 'maya',
      items: [
        {
          question: 'Is the audit really free?',
          answer:
            'Yes, completely. The audit is designed to give you clarity on where your Linnworks setup could be improved. If there is a clear opportunity for Rishvi to support you further, we can discuss next steps after the audit with no pressure.',
        },
        {
          question: 'Do you need access to our Linnworks account?',
          answer:
            'Not at the first stage. We begin with a conversation about your workflows, challenges, channels and current setup. If a deeper technical review is needed, we agree access requirements with you separately.',
        },
        {
          question: 'Is this only for large retailers?',
          answer:
            'No. We work with businesses at all stages of growth. If you are actively using Linnworks and want to reduce manual work, improve reporting or streamline operations, the audit is relevant for you.',
        },
        {
          question: 'What Linnworks services do you provide?',
          answer:
            'We provide custom workflows, SQL scripts, macros, on-screen automation, shipping integrations, channel integrations, AI-assisted workflow tools and Linnworks customisation apps.',
        },
        {
          question: 'What happens after I submit the form?',
          answer:
            'A member of the Rishvi team will review your enquiry, contact you to understand your current setup, and arrange the audit call at a time that suits you.',
        },
        {
          question: 'How long has Rishvi been working with Linnworks?',
          answer:
            'Over 13 years. We have supported more than 550 e-commerce businesses and built over 850 custom SQL scripts during that time.',
        },
      ],
    },
    {
      type: 'split',
      anchor: 'contact',
      kicker: 'Contact Us',
      heading: 'Request Your Free Linnworks Efficiency Audit',
      button: { label: 'Request My Free Audit', href: auditFormUrl, newTab: true },
      form: 'auditRequest',
      drawing: 'call',
    },
  ],
}
