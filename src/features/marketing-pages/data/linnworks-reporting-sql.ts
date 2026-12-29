import { auditFormUrl, routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const linnworksReportingSql: MarketingPage = {
  path: routes.linnworksReportingSql,
  seoTitle: 'Linnworks Reporting & SQL Services | Custom Reports - Rishvi',
  description:
    'Outgrown Linnworks reporting? Rishvi builds custom SQL reports, data extracts and management dashboards for Linnworks. Book a free review.',
  title: 'Linnworks Reporting & SQL',
  blocks: [
    {
      type: 'split',
      kicker: 'Linnworks Reporting & SQL',
      heading: "Get The Answers Standard Reports Can't Give You",
      paragraphs: [
        "Linnworks holds a great deal of data, but its standard reports rarely answer the questions operations, finance and IT teams actually ask. The usual result is spreadsheet exports, manual stitching and numbers nobody fully trusts. As a Linnworks Certified Partner with 13+ years’ experience, we build custom reports, SQL scripts and dashboards that pull the right data on a schedule, so decisions come from reliable numbers instead of weekly spreadsheet work.",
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
      type: 'steps',
      row: true,
      heading: 'What a Typical Engagement Looks Like',
      items: [
        { title: 'Review', text: 'We agree the questions your reports must answer and look at what you use today.', drawing: 'discovery' },
        { title: 'Diagnose', text: 'We identify the data gaps, manual exports and inconsistent numbers behind the problem.', drawing: 'planning' },
        { title: 'Fix', text: 'We build the SQL reports, extracts or dashboards and schedule them to run automatically.', drawing: 'building' },
        { title: 'Confirm', text: 'We check the numbers against real data and document how each report works before handing back.', drawing: 'open' },
      ],
    },
    {
      type: 'services',
      heading: 'Practical Examples',
      lead: 'Typical reporting gaps we close, and how each one is resolved.',
      items: [
        {
          title: 'Weekly spreadsheet stitching',
          text: 'Hours were spent combining exports every week. A scheduled SQL report now delivers the finished view.',
          drawing: 'reports',
        },
        {
          title: 'Slow-moving stock hidden',
          text: 'Stock cover against recent sales was only checked monthly. A report now shows it weekly by product and channel.',
          drawing: 'shelves',
        },
        {
          title: 'No cross-channel view',
          text: 'Performance was reviewed channel by channel. One report now compares sales and margin across all channels.',
          drawing: 'connected',
        },
        {
          title: "Numbers that don't agree",
          text: 'Different reports gave different totals. Agreed definitions and one source of data now give a single answer.',
          drawing: 'ledger',
        },
        {
          title: 'Data stuck in Linnworks',
          text: 'Finance needed order data in another system. A structured extract now feeds it automatically.',
          drawing: 'workflow',
        },
        {
          title: 'Reports nobody can find',
          text: "Key reports lived on one person's PC. They are now scheduled, documented and sent to the right people.",
          drawing: 'ongoing',
        },
      ],
    },
    { type: 'stats' },
    {
      type: 'mosaic',
      kicker: 'Typical Outcomes',
      heading: 'What Better Reporting Looks Like',
      lead: 'From quick wins to deep customisation we build solutions around how your business actually operates.',
      items: [
        { title: 'Less Time On Reports', drawing: 'routine', text: 'Hours handed back to your team every week' },
        { title: 'One Trusted Set Of Numbers', drawing: 'ledger', text: 'Everyone works from the same figures' },
        { title: 'Earlier Warning Signs', drawing: 'forecast', text: 'Stock, sales and margin issues spotted sooner' },
        { title: 'Reports That Run Themselves', drawing: 'reports', text: 'Scheduled delivery, no manual rebuilds' },
        { title: 'Reporting That Scales', drawing: 'analytics', text: 'New channels and products added without starting over' },
      ],
    },
    {
      type: 'split',
      kicker: 'Why Us',
      heading: 'Spending Too Long Building Reports By Hand?',
      paragraphs: [
        'The best way to find out is a quick, no-obligation review. Our Linnworks Efficiency Audit shows exactly where reporting gaps are costing you time and accuracy, before any work begins.',
      ],
      button: { label: 'Book Your Free Efficiency Review', href: routes.linnworksEfficiencyAudit },
      drawing: 'sql',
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
