import type { NewsItem } from '@/shared/components/sections/News'
import { routes, type RoutePath } from '@/shared/config/routes'
import type { Stat } from '@/shared/config/stats'
import type { TextItem } from '@/shared/types/content'
import type { FaqItem } from '@/shared/types/common'

/** The page's words, exactly as on rishvi.co.uk/odoo-partner/ */
export const intro = {
  kicker: 'Rishvi, Your Trusted Odoo Partner in The UK',
  heading: 'Empowering Businesses with Smart Odoo ERP Solutions',
  paragraphs: [
    'At Rishvi, we help organizations unlock efficiency, transparency, and growth through tailored Odoo ERP implementations.',
    'As an official Odoo Partner, our mission is to simplify business management with flexible, scalable, and fully integrated ERP systems.',
  ],
  quote: '“From strategy to support - we make Odoo work for you.”',
  button: 'Book a Consultation',
}

export const services = {
  kicker: 'Services',
  heading: 'Our Odoo Services',
  lead: 'We provide end-to-end Odoo services - from consultation to continuous improvement.',
  link: 'Learn More',
}

export const serviceItems: (TextItem & { href: RoutePath })[] = [
  {
    title: 'Odoo Implementation',
    text: 'Seamless deployment of Odoo ERP customized to your workflows. We ensure minimal downtime and maximum ROI.',
    href: routes.docsOdooImplementation,
  },
  {
    title: 'Odoo Customization',
    text: 'Every module, report, and process can be tailored to fit your business operations perfectly.',
    href: routes.docsOdooCustomization,
  },
  {
    title: 'Odoo Integration',
    text: 'We integrate Odoo with other platforms like eCommerce, CRM, Payment Gateways, and third-party APIs for unified management.',
    href: routes.docsOdooIntegration,
  },
  {
    title: 'Odoo Migration',
    text: 'Upgrade to the latest Odoo version or move from legacy systems without data loss or disruption.',
    href: routes.docsOdooMigration,
  },
  {
    title: 'Odoo Training & Support',
    text: 'Comprehensive user training and reliable post-deployment support to keep your ERP running efficiently.',
    href: routes.docsOdooTrainingSupport,
  },
  {
    title: 'Odoo Consulting',
    text: 'Our experts help you identify business bottlenecks and design optimized workflows powered by Odoo.',
    href: routes.docsOdooConsulting,
  },
]

export const partner = {
  kicker: 'Partner',
  heading: 'Your Trusted Odoo Partner for Digital Transformation',
  lead: 'We specialize in Odoo implementation, customization, and support - helping businesses streamline operations with powerful open-source solutions',
}

/** Odoo's own film. The title is the one on YouTube, for screen readers. */
export const video = {
  youtubeId: '7gehVWZUOIQ',
  title: 'What is Odoo? Discover Odoo in 2 minutes.',
}

export const faq = {
  kicker: "FAQ's",
  heading: 'Frequently Asked Questions',
}

export const questions: FaqItem[] = [
  {
    question: 'What is Odoo ERP?',
    answer:
      'Odoo is an open-source business management software that offers a complete suite of applications for accounting, CRM, HR, manufacturing, inventory, and more, all integrated under one platform.',
  },
  {
    question: 'Why should I choose Rishvi as my Odoo Partner?',
    answer:
      'We combine technical expertise with deep business understanding to deliver Odoo solutions that are not only functional but also future-ready. Our team ensures a seamless, personalized experience at every stage.',
  },
  {
    question: 'How long does an Odoo implementation take?',
    answer:
      'Implementation timelines vary based on project scope, typically 4 to 12 weeks for standard setups. Customizations may take longer, but we ensure transparency and progress tracking throughout.',
  },
  {
    question: 'Can Odoo integrate with my existing systems?',
    answer:
      'Yes! We specialize in Odoo integrations with CRM, eCommerce platforms (Shopify, WooCommerce), payment gateways, and accounting systems like Tally or QuickBooks.',
  },
  {
    question: 'Do you provide post-implementation support?',
    answer:
      'Absolutely. We offer ongoing support and maintenance, including updates, bug fixes, and user assistance, ensuring your Odoo stays optimized and reliable.',
  },
  {
    question: 'Can Rishvi help upgrade my old Odoo version?',
    answer:
      'Yes, we provide Odoo migration services from older versions to the latest one, ensuring data integrity and improved performance.',
  },
  {
    question: 'Is Odoo suitable for small businesses?',
    answer:
      'Definitely. Odoo is modular and scalable, making it perfect for startups and growing businesses who want enterprise-level tools at affordable costs.',
  },
]

/** The live heading has no number between "over" and "years" either. */
export const experience = {
  kicker: 'Our Experience',
  heading: 'With over years of experience in Odoo',
}

export const numbers: Stat[] = [
  { value: 50, suffix: '+', label: 'Odoo Deployments', icon: 'projects' },
  { value: 10, suffix: '+', label: 'Industries Served', icon: 'industries' },
  { value: 99, suffix: '%', label: 'Client Retention Rate', icon: 'clients' },
]

export const whyChoose = {
  kicker: 'Why Rishvi',
  heading: 'Why Choose Rishvi as Your Odoo Partner',
  paragraphs: [
    'Choosing the right Odoo partner means choosing a smoother path to business growth.',
    'Here’s why our clients trust us:',
  ],
  points: [
    'Certified Odoo Experts with hands-on experience.',
    'Custom, not cookie-cutter solutions.',
    'Agile and transparent communication throughout the project.',
    'Global clientele with local understanding.',
    'Continuous improvement mindset - not just go-live support.',
    'Proven implementation methodology ensuring success at every step.',
  ],
}

export const newsIntro = {
  kicker: 'Latest Update',
  heading: 'Read Our Latest News',
  lead: 'Stay updated with the latest news and insights from our industry and beyond.',
}

/** Two of the excerpts stop in the middle of a sentence on the live page too. */
export const news: NewsItem[] = [
  {
    title: 'How to Manage Manufacturing Operations Efficiently Using Odoo MRP',
    excerpt:
      'In today’s competitive manufacturing environment, efficiency isn’t just a goal, it’s a necessity.',
    href: routes.howToManageManufacturingOperationsEfficientlyUsingOdooMrp,
    bannerLines: ['How to Manage', 'Manufacturing Operations', 'Efficiently Using Odoo MRP'],
    date: 'January 27, 2026',
  },
  {
    title: 'How to Automate Your Sales Funnel in Odoo CRM Using Email & Workflows?',
    excerpt: 'In the fast-paced world of B2B and B2C, handling leads',
    href: routes.howToAutomateYourSalesFunnelInOdooCrmUsingEmailWorkflows,
    bannerLines: ['How to Automate Your', 'Sales Funnel in Odoo CRM', 'Using Email & Workflows?'],
    date: 'January 13, 2026',
  },
  {
    title: 'How to Connect Odoo ERP with Power BI for Advanced Business Analytics',
    excerpt: 'Large amounts of data are produced by modern companies in a',
    href: routes.howToConnectOdooErpWithPowerBiForAdvancedBusinessAnalytics,
    bannerLines: ['How to Connect Odoo ERP', 'with Power BI for', 'Advanced Business Analytics'],
    date: 'December 30, 2025',
  },
]
