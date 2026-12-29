import { routes, type RoutePath } from '@/shared/config/routes'
import type { TextItem } from '@/shared/types/content'
import type { DrawingName } from '../drawings'
import { platforms, platformsHeading } from './platforms'

interface GroupPage extends TextItem {
  path: RoutePath
  drawing: DrawingName
}

/** The five pages around Power Automate, with the texts of the live page. */
const powers: readonly GroupPage[] = [
  {
    title: 'Power AI',
    text: 'Unlock insights and automation with Power AI.',
    path: routes.powerAi,
    drawing: 'miniAi',
  },
  {
    title: 'Power Build',
    text: "Accelerate development with Power Build's streamlined tools.",
    path: routes.powerBuild,
    drawing: 'miniBuild',
  },
  {
    title: 'Power Govern',
    text: 'Ensure compliance and data integrity with Power Govern.',
    path: routes.powerGovern,
    drawing: 'miniGovern',
  },
  {
    title: 'Power Migrate',
    text: 'Efficiently migrate data across platforms with Power Migrate.',
    path: routes.powerMigrate,
    drawing: 'miniMigrate',
  },
  {
    title: 'Power Setup',
    text: 'Quickly configure and optimize systems with Power Setup.',
    path: routes.powerSetup,
    drawing: 'miniSetup',
  },
]

/** The pages in the Services menu. The live Services page has no texts for them, so they show only their names. */
const services: readonly Omit<GroupPage, 'text'>[] = [
  { title: 'Power Automate', path: routes.powerAutomate, drawing: 'flow' },
  { title: 'Software Development', path: routes.softwareDevelopment, drawing: 'codeToApp' },
  { title: 'Digital Marketing', path: routes.digitalMarketing, drawing: 'campaign' },
  { title: 'Virtual Services', path: routes.virtualServices, drawing: 'assistant' },
  { title: 'Multichannel Solutions', path: routes.multichannelSolutions, drawing: 'stock' },
]

/** Pages that belong together, by the name that the page data uses. */
export const groups = {
  platforms: { heading: platformsHeading, pages: platforms },
  powers: { heading: 'Power Automate', pages: powers },
  services: { heading: 'Services', pages: services },
} as const

export type GroupName = keyof typeof groups
