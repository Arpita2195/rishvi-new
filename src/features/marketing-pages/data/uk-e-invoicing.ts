import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

/** The website that this text comes from. Its articles still open there. */
const original = 'https://ukeinvoice.co.uk/'

export const ukEInvoicing: MarketingPage = {
  path: routes.ukEInvoicing,
  seoTitle: 'UK e-Invoicing Solutions for Businesses | Digital Invoices',
  description:
    'UK e-Invoicing solutions for UK businesses. We provide consulting, implementation, and system integration services to support digital invoicing adoption.',
  title: 'UK E-Invoicing',
  // The same text is on both websites, so search engines are sent to that one. Remove this when it is switched off.
  canonical: original,
  hero: {
    label: 'UK E-Invoicing Mandate 2029',
    heading: 'UK E-Invoicing is Coming. Is Your Business Ready?',
    lead: 'The UK is moving toward structured electronic invoicing as part of its digital tax transformation. We help businesses prepare their systems, workflows, and integrations to support compliant e-invoicing before upcoming regulatory changes.',
    buttons: [
      { label: 'Book a Consultation', href: '#contact' },
      { label: 'Learn About UK e-Invoicing', href: '#about-ukeinvoicing' },
    ],
    drawing: 'orbits',
    drawingText: 'Rishvi in the middle of QuickBooks, Shopify, Sage, Xero, Odoo, Tally and other software.',
  },
  blocks: [
    {
      type: 'spotlight',
      heading: 'Key Capabilities for Modern e-Invoicing',
      lead: 'Our solutions help businesses modernise invoicing processes by integrating systems, automating workflows, and preparing organisations for the future of electronic invoicing in the UK.',
      drawing: 'invoicingHub',
      items: [
        {
          title: 'e-Invoicing Readiness Assessment',
          text: 'Evaluate how prepared your organisation is for electronic invoicing with a detailed analysis of existing accounting systems, workflows, and compliance requirements.',
        },
        {
          title: 'System Integration',
          text: 'Connect accounting platforms, ERP systems, and business applications to enable seamless digital invoice data exchange and automated financial workflows.',
        },
        {
          title: 'Invoice Data Automation',
          text: 'Reduce manual processing by automating invoice creation, validation, and data transfer between financial systems to improve efficiency and reduce operational errors.',
        },
        {
          title: 'Compliance Preparation',
          text: 'Prepare your organisation for evolving electronic invoicing regulations with guidance on standards, processes, and system readiness for upcoming regulatory changes.',
        },
        {
          title: 'Workflow Optimisation',
          text: 'Improve efficiency by redesigning invoicing workflows to reduce manual tasks, minimise errors, and accelerate processing times across your financial operations.',
        },
        {
          title: 'Reporting & Insights',
          text: 'Gain better visibility into invoicing operations with improved financial data management and reporting capabilities for smarter business decisions.',
        },
      ],
    },
    {
      type: 'split',
      heading: 'Supporting Businesses in the Transition to UK e-Invoicing',
      paragraphs: [
        'As the UK moves toward digital tax systems and structured electronic invoicing, businesses will need to modernise how invoices are created, exchanged, and processed.',
        'We support organisations in preparing for this transition by helping them evaluate their current systems, improve invoicing workflows, and implement technologies that enable automated and compliant invoice processing.',
        'Our approach focuses on practical implementation — connecting accounting systems, ERP platforms, and business applications so that companies can move away from manual invoicing and adopt efficient digital processes.',
      ],
      button: { label: 'Contact Us', href: '#contact' },
      drawing: 'softwareHub',
      drawingText:
        'Rishvi joins Tally, Xero, Shopify, Odoo, IRIS, QuickBooks, Sage and other software, for VAT Validation, Invoice Processing, Document Archiving and Data Synchronization.',
      wideDrawing: true,
      flip: true,
    },
    {
      type: 'chart',
      heading: 'Why Businesses Are Moving to Electronic Invoicing',
      lead: 'Electronic invoicing improves operational efficiency, reduces manual processes, and accelerates financial workflows.',
      names: ['Traditional Invoices', 'Electronic Invoices'],
      // The live chart gives no unit and no source for these numbers
      measures: [
        { name: 'Processing Time', values: [10, 3] },
        { name: 'Error Rate', values: [8, 2] },
        { name: 'Cost Per Invoice', values: [9, 2] },
        { name: 'Payment Speed', values: [5, 8] },
        { name: 'Compliance Readiness', values: [4, 9] },
      ],
      max: 10,
    },
    {
      type: 'climb',
      anchor: 'about-ukeinvoicing',
      heading: 'UK e-Invoicing Implementation Timeline',
      lead: 'The United Kingdom is gradually moving toward structured electronic invoicing as part of its broader digital tax transformation strategy. Through consultation, policy development, and industry collaboration, the government is preparing businesses for a transition to modern digital invoicing frameworks.',
      steps: [
        {
          date: '2024–2025',
          title: 'Government Consultation and Industry Feedback',
          text: 'Government consultation begins to explore the adoption of electronic invoicing across UK businesses. Authorities gather industry feedback to design a modern digital invoicing framework.',
        },
        {
          date: '2025–2026',
          title: 'Policy Framework and Technical Roadmap',
          text: 'Policy framework and technical standards are expected to be defined. This phase focuses on building the infrastructure and interoperability models for electronic invoice exchange systems and networks.',
        },
        {
          date: '2026–2028',
          title: 'Business Preparation and System Readiness',
          text: 'Businesses begin preparing their financial systems for electronic invoicing. Organisations upgrade accounting software, automate workflows, and improve digital compliance readiness.',
        },
        {
          date: '1 April 2029',
          title: 'Mandatory Electronic Invoicing Implementation',
          text: 'Electronic invoicing becomes mandatory for VAT-related transactions in the UK. Businesses must issue and receive structured invoices through compliant digital systems to meet regulatory requirements.',
        },
      ],
    },
    {
      type: 'split',
      heading: 'Why Choose Rishvi',
      paragraphs: [
        'We combine regulatory knowledge and integration expertise to help UK businesses prepare for electronic invoicing efficiently and confidently.',
      ],
      items: [
        {
          title: 'UK e-Invoicing Expertise',
          text: 'Understanding of UK digital tax initiatives and evolving electronic invoicing requirements.',
        },
        {
          title: 'SME-Focused Approach',
          text: 'Solutions designed for small and medium-sized businesses without complex infrastructure.',
        },
        {
          title: 'Reliable Integrations',
          text: 'Experience integrating ERP and accounting platforms with modern digital workflows.',
        },
        {
          title: 'Future-Ready Strategy',
          text: 'Helping businesses prepare early for upcoming electronic invoicing requirements.',
        },
      ],
      drawing: 'planner',
    },
    {
      type: 'services',
      heading: 'Our Services',
      lead: 'Comprehensive solutions designed to help UK businesses prepare for electronic invoicing and future digital tax requirements.',
      items: [
        {
          title: 'UK e-Invoicing Consultation',
          text: 'Expert guidance to help businesses understand upcoming UK e-invoicing regulations and prepare for compliance.',
          drawing: 'consultation',
        },
        {
          title: 'ERP & Accounting Integration',
          text: 'Integration support for systems like Xero, QuickBooks, Sage, and Odoo to enable structured electronic invoicing.',
          drawing: 'ledger',
        },
        {
          title: 'E-Invoicing Implementation',
          text: 'End-to-end assistance to implement electronic invoicing workflows within existing accounting and ERP systems.',
          drawing: 'rollout',
        },
        {
          title: 'Compliance Readiness Assessment',
          text: 'Evaluate your current invoicing process and identify the changes required to meet future UK digital invoicing standards.',
          drawing: 'gauge',
        },
        {
          title: 'Workflow Automation',
          text: 'Automate invoice creation, validation, and exchange processes to reduce manual work and improve efficiency.',
          drawing: 'macro',
        },
        {
          title: 'Advisory & Support',
          text: 'Ongoing support to help businesses adapt to evolving digital tax requirements and invoicing standards.',
          drawing: 'ongoing',
        },
      ],
    },
    {
      type: 'corners',
      heading: 'How UK e-Invoicing Works',
      lead: 'Electronic invoicing allows businesses to exchange structured invoice data digitally between accounting systems. Instead of sending PDFs by email, invoices are generated, transmitted, validated, and received automatically through compliant digital platforms.',
      model: 'uk',
    },
    {
      type: 'faq',
      intro: {
        heading: 'Frequently Asked Questions',
        lead: 'Find answers to common questions about UK e-invoicing, upcoming regulations, and how businesses can prepare for the transition to electronic invoicing.',
      },
      who: 'sam',
      items: [
        {
          question: '1. What is electronic invoicing?',
          answer:
            'Electronic invoicing (e-invoicing) is the automated exchange of invoice data between business systems using structured digital formats. Unlike PDF invoices sent by email, e-invoices allow systems to process, validate, and record invoice data automatically.',
        },
        {
          question: '2. Is e-invoicing mandatory in the UK?',
          answer:
            'The UK government is moving toward mandatory electronic invoicing as part of its digital tax transformation strategy. Mandatory structured e-invoicing for VAT transactions is expected to be introduced from 1 April 2029, requiring businesses to exchange invoices through compliant digital systems.',
        },
        {
          question: '3. What is the difference between a PDF invoice and an e-invoice?',
          answer:
            'A PDF invoice is a visual document that must be manually processed by accounting teams. An e-invoice contains structured data that accounting systems can automatically read, validate, and process without manual entry.',
        },
        {
          question: '4. Do small businesses need to adopt e-invoicing?',
          answer:
            'Yes. Once the mandate is implemented, most VAT-registered businesses will need systems capable of sending and receiving structured electronic invoices. Preparing early helps businesses avoid last-minute system changes.',
        },
        {
          question: '5. Can e-invoicing work with my existing accounting software?',
          answer:
            'Yes. Most electronic invoicing solutions can integrate with popular accounting platforms and ERP systems. Integration allows businesses to generate and exchange invoices digitally without replacing their current financial systems.',
        },
        {
          question: '6. What are the benefits of electronic invoicing?',
          answer: 'Electronic invoicing helps businesses improve efficiency and reduce operational costs by:',
          points: [
            'Reducing manual invoice processing',
            'Minimising errors in financial data',
            'Accelerating invoice approvals and payments',
            'Improving financial visibility and reporting',
          ],
        },
        {
          question: '7. How can businesses prepare for UK e-invoicing?',
          answer:
            'Businesses should begin by reviewing their current invoicing processes and financial systems. Preparation may include upgrading accounting software, automating invoice workflows, and integrating systems that support structured invoice exchange.',
        },
        {
          question: '8. How can Rishvi help businesses prepare for e-invoicing?',
          answer:
            'Rishvi helps organisations prepare for the transition to electronic invoicing through readiness assessments, system integration, workflow automation, and compliance advisory services designed to support future UK digital invoicing requirements.',
        },
      ],
    },
    {
      type: 'split',
      heading: 'Connecting Businesses Through Digital Invoicing',
      paragraphs: [
        'Modern electronic invoicing enables businesses to exchange structured invoice data securely between accounting systems. Through integration, automation, and digital workflows, organisations can streamline invoicing operations and prepare for the future of electronic invoicing requirements.',
      ],
      items: [
        {
          title: 'Automated Invoice Workflows',
          text: 'Reduce manual processing by automating invoice creation, validation, and data transfer between systems.',
        },
        {
          title: 'Digital Compliance Readiness',
          text: 'Prepare financial systems for evolving electronic invoicing frameworks and digital tax requirements.',
        },
        {
          title: 'Scalable Digital Infrastructure',
          text: 'Build invoicing processes that can adapt to future regulatory changes and digital transformation initiatives.',
        },
      ],
      drawing: 'globe',
      flip: true,
    },
    {
      type: 'band',
      heading: 'Start Preparing Your Business for UK E-Invoicing Today',
      text: 'Get expert guidance to modernise your invoicing systems and prepare for upcoming UK electronic invoicing requirements.',
      button: { label: 'Book a Consultation', href: '#contact' },
    },
    {
      type: 'certification',
      intro: {
        heading: 'Enterprise-Level Security & Compliance',
        lead: 'Security and reliability are at the core of our digital solutions. Our processes and systems follow internationally recognised standards to ensure data protection, operational excellence, and trusted digital transactions.',
      },
      logosOnly: true,
    },
    {
      type: 'news',
      intro: {
        heading: 'Latest Insights & Updates',
        lead: 'Stay informed with the latest insights, news, and developments in UK electronic invoicing and digital compliance.',
      },
      from: [
        {
          title: 'How UK E-Invoicing Will Work: Peppol, Access Points and System-to-System Exchange Explained',
          excerpt:
            'The UK government has confirmed that mandatory e-invoicing will be introduced for VAT-registered businesses from 1 April 2029.',
          href: `${original}how-uk-e-invoicing-will-work-peppol-access-points-and-system-to-system-exchange-explained/`,
          picture: { src: '/uk-e-invoicing/how-uk-e-invoicing-will-work', alt: '' },
        },
        {
          title: 'What Is a Valid E-Invoice in the UK? Why PDF Invoices Will Not Be Compliant from 2029',
          excerpt:
            'Following the Autumn Budget 2025 announcement, the UK government confirmed that mandatory e-invoicing will apply to all VAT-registered businesses from 1 April 2029.',
          href: `${original}what-is-a-valid-e-invoice-in-the-uk-why-pdf-invoices-will-not-be-compliant-from-2029/`,
          picture: { src: '/uk-e-invoicing/what-is-a-valid-e-invoice', alt: '' },
        },
        {
          title: 'UK E-Invoicing Becomes Mandatory from April 2029: What VAT-Registered Businesses Must Know',
          excerpt:
            'The UK government has confirmed in the Autumn Budget 2025 that electronic invoicing (e-invoicing) will become mandatory for all VAT-registered businesses from 1 April 2029.',
          href: `${original}uk-e-invoicing-becomes-mandatory-from-april-2029-what-vat-registered-businesses-must-know/`,
          picture: { src: '/uk-e-invoicing/uk-e-invoicing-becomes-mandatory', alt: '' },
        },
      ],
    },
    { type: 'news', intro: { heading: 'UK E-Invoicing Articles' }, from: 'uk-e-invoicing', all: true },
    {
      type: 'split',
      anchor: 'contact',
      heading: 'Talk to Our Experts',
      paragraphs: [
        'Have questions about UK e-invoicing or need guidance on preparing your systems for the upcoming digital invoicing requirements? Our team is here to help. Fill out the form and we will get back to you shortly.',
      ],
      button: { label: 'Submit Request', href: routes.contactUs },
      drawing: 'call',
    },
  ],
  noCta: true,
}
