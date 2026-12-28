import { pageHref, routes, type RoutePath } from '@/shared/config/routes'
import type { Feature, Picture } from '../linnworks.types'
import { audit } from './audit'

const picture = (path: string, width: number, height: number, alt: string): Picture => ({
  src: `/linnworks/${path}.webp`,
  width,
  height,
  alt,
})
const card = (title: string, text: string): Feature => ({ title, points: [text] })

const charts = picture('efficiency-audit/charts', 1000, 667, 'Reviewing performance charts on a laptop')
const dashboards = picture('efficiency-audit/dashboards', 828, 620, 'Analytics dashboards on a laptop and smartphone')

export interface ServicePageData {
  path: RoutePath
  name: string
  meta: { title: string; description: string }
  heading: string
  intro: string[]
  image: Picture
  steps: { title: string; text: string }[]
  examplesLead: string
  examples: Feature[]
  /** Where "Request My Free Audit" under the examples leads. */
  examplesHref: string
  outcomesHeading: string
  outcomes: Feature[]
  outcomesImage: Picture
  unsure: { heading: string; text: string; images: Picture[] }
}

const steps = (review: string, diagnose: string, fix: string, confirm: string) => [
  { title: 'Review:', text: review },
  { title: 'Diagnose:', text: diagnose },
  { title: 'Fix:', text: fix },
  { title: 'Confirm:', text: confirm },
]
const auditPage = pageHref(routes.linnworksEfficiencyAudit)

/** As on rishvi.co.uk/linnworks-optimisation-services/ */
export const optimisation: ServicePageData = {
  path: routes.linnworksOptimisationServices,
  name: 'Linnworks Optimisation',
  meta: {
    title: 'Linnworks Optimisation Services',
    description:
      'Get more from the Linnworks setup you already have. We fix workflows, rules, and reporting that have drifted out of sync before any new development begins.',
  },
  heading: 'Get more from the setup you already have.',
  intro: [
    'Not every Linnworks problem needs a rebuild. Often, the setup you already have is capable of far more than it’s currently delivering it just hasn’t been configured, cleaned up, or adjusted as your business has grown. Linnworks Optimisation is about correcting and improving what’s already in place: fixing workflows that have drifted out of sync, resolving rules that no longer match how you operate, and removing the manual workarounds that have built up over time.',
    'This is usually the first conversation we have with a new client before any new development, integration, or automation work begins, we make sure the existing foundation is solid.',
  ],
  image: picture('services/warehouse', 1600, 1022, 'Team walking through a busy warehouse aisle'),
  steps: steps(
    'We audit your current Linnworks configuration: order flow, stock rules, channel mappings, and reporting setup.',
    'We identify where inefficiencies, manual steps, or outdated rules are quietly costing time or causing errors.',
    'We correct configuration issues, streamline workflows, and tidy up rules and automations that have become inconsistent or redundant.',
    'We test the changes against real order/stock data to confirm the fix holds before handing back.',
  ),
  examplesLead:
    'Real friction points we regularly fix in existing Linnworks setups the kind of issues that build up quietly as a business grows.',
  examples: [
    card('Manual order routing', "Staff routed orders by hand because the Rules Engine hadn't been updated for new channels. Rules now route orders automatically."),
    card('Hours spent on manual reporting', 'Reports were built once and never revisited. They now run on a schedule.'),
    card('Inefficient workflows slowing dispatch', 'Workflows built for lower volumes were slowing dispatch. Streamlining them cuts processing time.'),
    card('Staff manually managing exceptions', 'Exceptions were handled by hand. Rules now handle them automatically.'),
    card('No visibility across channels', 'A fragmented setup hid what was happening per channel. A consistent configuration gives a single view.'),
    card('Workflows that made sense', "Setups that suited low volumes now restrict growth. They're reworked to scale with current and future volume."),
  ],
  examplesHref: '#request-audit',
  outcomesHeading: 'What Optimised Setups Look Like',
  outcomes: [
    card('Less Manual Work', 'Reduced manual workload for staff'),
    card('Fewer Stock & Order Errors', 'Fewer stock and order errors'),
    card('Faster Processing & Dispatch', 'Faster order processing and dispatch'),
    card('Clearer, More Reliable Reporting', 'Clearer, more reliable reporting'),
    card('A Setup That Scales With You', 'A setup that scales with order volume instead of restricting it'),
  ],
  outcomesImage: charts,
  unsure: {
    heading: 'Not Sure If Your Setup Needs Optimising?',
    text: 'The best way to know is a quick, no-obligation review. Our Linnworks Efficiency Audit shows you exactly where your current setup is losing time or accuracy before any work begins.',
    images: [dashboards],
  },
}

/** As on rishvi.co.uk/linnworks-automation-rules-engine/ */
export const automation: ServicePageData = {
  path: routes.linnworksAutomationRulesEngine,
  name: 'Linnworks Automation & Rules Engine',
  meta: {
    title: 'Linnworks Automation & Rules Engine',
    description:
      'Fix complex Linnworks Rules Engine setups and automate manual order work. Certified Linnworks partner, 12+ years. Book a free efficiency review.',
  },
  heading: "Automate the Work That's Slowing You Down",
  intro: [
    'The Linnworks Rules Engine and macros are powerful but only when they’re built correctly. Complex, half-finished or conflicting rules are one of the most common problems power users bring to us. As a Linnworks Certified Partner with 13+ years’ experience, we review, rebuild and extend your automation so the right thing happens to every order, automatically with no daily manual intervention.',
  ],
  image: picture('services/robot', 1500, 901, 'Industrial robot arm automating work'),
  steps: steps(
    "We audit your current Rules Engine, macros and on-screen automations to see what's actually running.",
    'We identify rules firing in the wrong order, conflicting conditions, and manual steps that should be automatic.',
    'We rebuild and extend your rules and macros so they run cleanly and predictably.',
    'We test the changes against real orders before handing back.',
  ),
  examplesLead: 'Real Rules Engine and macro problems we fix, and how each one is resolved.',
  examples: [
    card('Conflicting rules', 'Rules fired in the wrong order and contradicted each other rebuilt so every order routes correctly the first time.'),
    card('Manual payment assignment', 'Staff assigned payment methods by hand every day automated with an Assign Payment Method by Source & Sub-Source macro.'),
    card('Manual manifest filing', 'Manifests were filed manually each day automated with an Auto File Manifest routine.'),
    card('Problem orders slipping through', 'Orders needing holds or flags were checked by eye rules now flag and hold them automatically.'),
    card('Repetitive on-screen actions', 'Despatch dates and package splits were done manually replaced with one-click on-screen automations.'),
    card('Wrong shipping service picked', 'Service was chosen manually per order, rules now assign it by channel, weight or value.'),
  ],
  examplesHref: auditPage,
  outcomesHeading: 'What Better Automation Looks Like',
  outcomes: [
    card('Less Manual Processing', 'Hours handed back to your team every week'),
    card('Fewer Errors', 'Automation removes the mistakes. manual steps create'),
    card('Rules You Can Trust', 'No more second-guessing what the engine will do'),
    card('Faster, Consistent Dispatch', 'Orders processed the same way every time'),
    card('Automation That Scales', 'A setup that copes as volume and channels grow'),
  ],
  outcomesImage: charts,
  unsure: {
    heading: 'Not Sure Which Rules Are Costing You Time?',
    text: 'The best way to find out is a quick, no-obligation review. Our Linnworks Efficiency Audit shows exactly where a rebuilt Rules Engine or new automation would save you hours before any work begins.',
    images: [],
  },
}

/** As on rishvi.co.uk/linnworks-api-integration/ */
export const apiIntegration: ServicePageData = {
  path: routes.linnworksApiIntegration,
  name: 'Linnworks API & Custom Integration',
  meta: {
    title: 'Linnworks API & Custom Integration',
    description:
      'Custom Linnworks API integrations for marketplaces, ERP/accounting and couriers. Certified Linnworks partner, 12+ years. Book a free Efficiency Review.',
  },
  heading: 'Connect Linnworks to Everything You Run On',
  intro: [
    "When the standard connectors aren’t enough, we work directly with the Linnworks API to connect the systems you rely on marketplaces, accounting and ERP, and couriers. This is often the highest-value work we do: reliable, supported integrations built by certified developers, including channels Linnworks doesn’t support out of the box. As a Linnworks Certified Partner with 13+ years’ experience and 5+ shipping integrations already built, we make your tools talk to each other so nothing gets re-keyed by hand.",
  ],
  image: picture('services/integration', 1200, 833, 'Integration data on a computer screen'),
  steps: steps(
    'We map the systems you need connected and how data should flow.',
    'We identify the gaps unsupported channels, manual re-keying, mismatched data.',
    'We build the integration against the Linnworks API and test it end to end.',
    'We confirm it holds against real data and keep it maintained.',
  ),
  examplesLead: 'Typical integration problems we solve, and how each one is resolved.',
  examples: [
    card('Unsupported sales channel', 'Orders from a channel with no standard connector were keyed in by hand. A custom integration now imports them automatically.'),
    card('Manual courier labels', "Labels were created on the carrier's website and copied across. A direct carrier integration now generates labels and tracking inside Linnworks."),
    card('Accounting re-keying', 'Orders were re-entered into the accounting system every day. An integration now posts orders and invoices automatically.'),
    card('Tracking not reaching channels', 'Tracking numbers were added to marketplaces by hand. They now go back automatically at dispatch.'),
    card('Stock out of sync', 'Stock figures differed between Linnworks and the ERP. A scheduled stock sync keeps them aligned.'),
    card('Failed syncs unnoticed', 'Errors were found when customers complained. Alerts and monitoring now flag failures straight away.'),
  ],
  examplesHref: auditPage,
  outcomesHeading: 'What Better Automation Looks Like',
  outcomes: [
    card('No Re-Keying', 'Data moves between systems automatically'),
    card('Fewer Sync Errors', 'Orders, stock and tracking stay consistent'),
    card('Faster Order Flow', 'Orders reach dispatch and accounting without manual steps'),
    card('Integrations You Can Trust', 'Errors are flagged and fixed, not found by customers'),
    card('Room to Add Channels', 'New channels and systems connect without starting over'),
  ],
  outcomesImage: charts,
  unsure: {
    heading: 'Not Sure Which Systems Should Be Talking?',
    text: 'The best way to find out is a quick, no-obligation review. Our Linnworks Efficiency Audit shows exactly where manual re-keying or missing integrations are costing you time, before any work begins.',
    images: [],
  },
}

/** The parts every service page shares with the audit page. */
export const serviceShared = {
  action: audit.intro.action,
  badges: audit.intro.badges,
  outcomesLead: audit.services.lead,
  note: audit.note,
  request: audit.request,
}
