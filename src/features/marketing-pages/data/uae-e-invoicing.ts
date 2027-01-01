import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

/** Dates and rules from the Electronic Invoicing Guidelines of the UAE Ministry of Finance (October 2026), checked on 1 January 2027. */
export const uaeEInvoicing: MarketingPage = {
  path: routes.uaeEInvoicing,
  seoTitle: 'UAE e-Invoicing Integration & Consulting Services | Rishvi Ltd',
  description:
    'UAE e-Invoicing is mandatory from 1 January 2027 for large businesses and 1 July 2027 for all others. Get help with ERP integration, ASP selection and testing.',
  title: 'UAE E-Invoicing',
  blocks: [
    {
      type: 'split',
      kicker: 'ERP Integration Experts',
      heading: 'UAE E-Invoicing Readiness & Integration Services',
      paragraphs: [
        'UAE e-Invoicing is mandatory since 1 January 2027 for businesses with annual revenue of AED 50 million or more. Smaller businesses follow on 1 July 2027.',
        'We help companies implement compliant e-Invoicing workflows, integrate ERP systems with Peppol networks, and work with accredited providers, so you are ready for the date that applies to you.',
      ],
      button: { label: 'Get UAE e-Invoicing Consultation', href: routes.contactUs },
      drawing: 'softwareHub',
      drawingText:
        'Rishvi joins Tally, Xero, Shopify, Odoo, IRIS, QuickBooks, Sage and other software, for VAT Validation, Invoice Processing, Document Archiving and Data Synchronization.',
      wideDrawing: true,
    },
    {
      type: 'road',
      kicker: 'Timeline',
      heading: 'UAE e-Invoicing Implementation Timeline',
      lead: 'The rollout started with a pilot in July 2026. The date that applies to you depends on your annual revenue.',
      stops: [
        {
          title: 'Pilot Phase (Voluntary)',
          mark: 'start',
          facts: [['Start Date:', 'July 1, 2026']],
          text: 'Selected taxpayers joined a pilot program. Since this date, any business can also start e-Invoicing voluntarily.',
        },
        {
          title: 'Phase 1: Large Businesses',
          mark: 'large',
          facts: [
            ['Annual Revenue:', 'AED 50 Million or more'],
            ['ASP Appointment Deadline:', 'October 30, 2026'],
            ['Go-Live Date:', 'January 1, 2027'],
          ],
        },
        {
          title: 'Phase 2: All Other Businesses',
          mark: 'small',
          facts: [
            ['Annual Revenue:', 'Below AED 50 Million'],
            ['ASP Appointment Deadline:', 'March 31, 2027'],
            ['Go-Live Date:', 'July 1, 2027'],
          ],
        },
        {
          title: 'Phase 3: Government Entities (B2G)',
          mark: 'government',
          facts: [
            ['ASP Appointment Deadline:', 'March 31, 2027'],
            ['Go-Live Date:', 'October 1, 2027'],
          ],
        },
      ],
      quote:
        '“Businesses must appoint an Accredited Service Provider (ASP) by the deadline of their phase. Large businesses had to do so by October 30, 2026.”',
      button: { label: 'Book a Free Consultation', href: routes.contactUs },
    },
    {
      type: 'signs',
      kicker: 'Why Need Preparation',
      heading: 'What Happens If Your Business Is Not Ready?',
      lead: 'Without proper preparation, companies may face operational and compliance challenges.',
      drawing: 'stuck',
      question: 'Common risks include:',
      items: [
        'Invoice rejections due to incorrect formats',
        'Delayed payments from customers',
        'ERP integration issues with ASP platforms',
        'Last-minute compliance pressure',
        'Potential regulatory penalties',
      ],
      result: 'Early preparation ensures a smooth transition to the new digital invoicing environment.',
      button: { label: 'Contact Us', href: routes.contactUs },
    },
    {
      type: 'mosaic',
      kicker: 'How Rishvi Helps',
      heading: 'Our UAE e-Invoicing Services',
      items: [
        {
          title: 'e-Invoicing Readiness Assessment',
          text: 'Evaluate your existing invoicing workflows, ERP systems, and data structures to identify compliance gaps.',
          drawing: 'readiness',
        },
        {
          title: 'ERP Integration',
          text: 'Integrate your ERP or accounting system with UAE-approved e-Invoicing platforms and Peppol networks.',
          drawing: 'erp',
        },
        {
          title: 'ASP Selection Support',
          text: 'Help you evaluate and choose the right Accredited Service Provider based on your business needs.',
          drawing: 'provider',
        },
        {
          title: 'Data Mapping & Invoice Format Setup',
          text: 'Ensure your invoices meet the PINT AE data dictionary requirements.',
          drawing: 'mapping',
        },
        {
          title: 'Implementation & Testing',
          text: 'Support system configuration, sandbox testing, and end-to-end invoice validation.',
          drawing: 'testing',
        },
        {
          title: 'Compliance Advisory',
          text: 'Provide ongoing support for regulatory updates and technical changes.',
          drawing: 'advisory',
        },
      ],
    },
    {
      type: 'corners',
      kicker: 'UAE e-Invoicing Workflow',
      heading: 'How UAE e-Invoicing Works',
      lead: 'The UAE uses a Peppol-based 5-corner model. Invoices travel between the service providers of the seller and the buyer, and both report the tax data to the Federal Tax Authority.',
      model: 'uae',
    },
    {
      type: 'split',
      kicker: 'Why Choose Rishvi',
      heading: 'Why Work With Rishvi',
      paragraphs: ['Our team helps businesses navigate complex e-Invoicing requirements and technical integrations.'],
      points: [
        'Deep expertise in ERP integrations',
        'Experience with Peppol-based invoicing frameworks',
        'Independent consulting approach',
        'Support across multiple invoicing platforms',
        'End-to-end implementation assistance',
      ],
      note: 'We focus on practical solutions that fit your existing systems and workflows.',
      button: { label: 'Learn More About Us', href: routes.aboutUs },
      drawing: 'uaeNetwork',
      drawingText: 'One system joins accounting, invoices, ERP and people.',
      flip: true,
    },
    { type: 'certification' },
    {
      type: 'faq',
      intro: { kicker: "FAQ's", heading: 'Frequently Asked Questions' },
      who: 'noah',
      items: [
        {
          question: '1. What is UAE e-Invoicing and how does it work?',
          answer:
            'UAE e-Invoicing is a system where invoices are generated, transmitted, and stored in a structured electronic format. Businesses must send invoices through Accredited Service Providers (ASPs) using a Peppol-based network. The providers validate each invoice and report its tax data to the Federal Tax Authority.',
        },
        {
          question: '2. When is e-Invoicing mandatory in the UAE?',
          answer:
            'Since January 1, 2027 for businesses with annual revenue of AED 50 million or more. Businesses below AED 50 million must appoint an ASP by March 31, 2027 and start by July 1, 2027. Government entities must appoint an ASP by March 31, 2027 and start by October 1, 2027.',
        },
        {
          question: '3. Who needs to comply with UAE e-Invoicing regulations?',
          answer:
            'Anyone who makes business transactions in the UAE, whether or not they are registered for VAT. This covers transactions between businesses and with government entities. Sales to consumers are not in scope, and some activities are excluded, such as certain financial services and airline passenger tickets.',
        },
        {
          question: '4. Do I need an Accredited Service Provider (ASP) for UAE e-Invoicing?',
          answer:
            'Yes. Businesses must connect to the e-Invoicing system through a UAE-approved Accredited Service Provider (ASP) to exchange invoices and report tax data.',
        },
        {
          question: '5. Can my existing ERP system be used for UAE e-Invoicing?',
          answer:
            'Yes. Most ERP and accounting systems such as SAP, Oracle, Microsoft Dynamics, Odoo, and others can be integrated with e-Invoicing platforms using APIs or middleware solutions.',
        },
        {
          question: '6. What is the Peppol 5-corner model in UAE e-Invoicing?',
          answer:
            'The UAE uses a Peppol-based 5-corner model where invoices are exchanged between supplier and buyer through ASPs, while both ASPs report the tax data to the Federal Tax Authority. The five corners are the seller, the seller’s ASP, the buyer’s ASP, the buyer and the Federal Tax Authority.',
        },
        {
          question: '7. What is PINT AE format in UAE e-Invoicing?',
          answer:
            'PINT AE is the UAE-specific invoice data standard based on Peppol. It defines the structure and required fields for compliant e-Invoices and ensures interoperability across systems.',
        },
        {
          question: '8. What happens if my business is not ready for e-Invoicing?',
          answer:
            'Non-compliance may lead to invoice rejections, delays in payments, operational disruptions, and administrative penalties. The penalties for e-Invoicing are set out in Cabinet Decision No. 173 of 2026.',
        },
        {
          question: '9. How long does it take to implement UAE e-Invoicing?',
          answer:
            'Implementation typically takes between 4 to 12 weeks depending on your ERP system, business complexity, and integration requirements.',
        },
        {
          question: '10. How can Rishvi help with UAE e-Invoicing compliance?',
          answer:
            'Rishvi provides end-to-end support including readiness assessment, ERP integration, ASP selection guidance, data mapping, testing, and ongoing compliance consulting.',
        },
      ],
    },
    {
      type: 'news',
      intro: {
        kicker: 'Our Latest Update',
        heading: 'Read Our Latest News',
        lead: 'Stay updated with the latest news and insights from our industry and beyond.',
      },
      from: 'uae-e-invoicing',
    },
  ],
}
