import { Boxes, CodeXml, Globe, Megaphone, Workflow, type LucideIcon } from 'lucide-react'
import { routes, type RoutePath } from '@/shared/config/routes'

/** A position on the floor. */
export type Place = readonly [x: number, y: number]
export type Direction = 'x' | 'y' | '-y'
type Way = readonly [from: Place, to: Place]

export type Building = 'shopLeft' | 'shopMiddle' | 'shopRight' | 'hub' | 'warehouse' | 'home' | 'accounts' | 'office' | 'studio' | 'marketing'

export interface Plan {
  view: { x: number; y: number; w: number; h: number }
  /** From the back to the front, so that what stands in front covers what stands behind. */
  buildings: readonly (readonly [name: Building, at: Place])[]
  lanes: readonly Way[]
  arrows: readonly (readonly [at: Place, to: Direction])[]
  /** The parcel from the shop to Linnworks; the building covers the end of its way. */
  order: readonly Place[]
  /** The parcel from Linnworks to the warehouse. */
  goods: Way
  van: Way
  /** Where the parcel waits for the customer. */
  doorstep: Place
  /** The places of the names along the journey. */
  steps: Record<Step, Place>
  /** The places of the boards of Rishvi's services. */
  boards: Record<Service, Place>
}

export const steps = ['Amazon', 'eBay', 'Shopify', 'Warehouse', 'Delivery', 'Customer'] as const
type Step = (typeof steps)[number]
type Service = 'linnworks' | 'scripts' | 'odoo' | 'websites' | 'marketing'

/** What Rishvi provides, each on a board at its building. */
export const boards: readonly { id: Service; name: string; note: string; href: RoutePath; Icon: LucideIcon }[] = [
  { id: 'linnworks', name: 'Linnworks', note: 'Stock and orders in one place', href: routes.linnworks, Icon: Workflow },
  { id: 'websites', name: 'Website Development', note: 'Shopify and WooCommerce', href: routes.websiteDevelopment, Icon: Globe },
  { id: 'scripts', name: 'Scripts & Macros', note: 'Custom automation and AI', href: routes.linnworksDeveloperServices, Icon: CodeXml },
  { id: 'odoo', name: 'Odoo ERP Solutions', note: 'Invoices and accounts', href: routes.odooPartner, Icon: Boxes },
  { id: 'marketing', name: 'Digital Marketing', note: 'SEO, ads and email', href: routes.digitalMarketing, Icon: Megaphone },
]

/** Beside the text and on tablets: from the left to the right. */
export const wide: Plan = {
  view: { x: -640, y: -385, w: 1390, h: 985 },
  buildings: [
    ['shopRight', [-14, -5.6]], ['warehouse', [0.6, -13]], ['shopMiddle', [-14, -0.4]], ['home', [13.2, -12.4]],
    ['shopLeft', [-14, 4.8]], ['hub', [-3.6, -3.4]], ['marketing', [17, -3]], ['studio', [-4.8, 14.6]],
    ['accounts', [15, 6.4]], ['office', [5.9, 14.6]],
  ],
  lanes: [
    [[-10, -3.8], [-7.2, -3.8]], [[-10, 1.4], [-3, 1.4]], [[-10, 6.6], [-7.2, 6.6]], [[-7.2, -3.8], [-7.2, 6.6]],
    [[3, -4], [3, -9]], [[6, -10.8], [13, -10.8]],
    [[4, 0.6], [17, 0.6]], [[16, 0.6], [16, 7]], [[0, 4], [0, 15]], [[0, 13.4], [7.4, 13.4]], [[7.4, 13.4], [7.4, 15]],
  ],
  arrows: [[[-5.6, 1.4], 'x'], [[3, -5.6], '-y'], [[11.7, -10.8], 'x']],
  order: [[-9.6, 6.15], [-7.65, 6.15], [-7.65, 0.95], [-3.4, 0.95]],
  goods: [[2.55, -4], [2.55, -8.8]],
  van: [[7.9, -11.5], [9.5, -11.5]],
  doorstep: [14.6, -9.2],
  steps: {
    Amazon: [-15.9, -7.8], eBay: [-15.9, -2.6], Shopify: [-15.9, 2.6], Warehouse: [0.5, -14.5], Delivery: [10.4, -8.7], Customer: [11.4, -13.6],
  },
  boards: { linnworks: [4.3, 4.3], websites: [0.2, 19.9], scripts: [11.2, 19.9], odoo: [20.3, 11.7], marketing: [22, 1.8] },
}

/** On phones: the same journey from the top to the bottom. */
export const tall: Plan = {
  view: { x: -575, y: -390, w: 1070, h: 1490 },
  buildings: [
    ['shopRight', [-13.4, -6.4]], ['shopMiddle', [-13.4, -1.2]], ['shopLeft', [-13.4, 4]], ['hub', [-3.6, -3.4]],
    ['warehouse', [10.4, -2]], ['office', [-2.8, 10.6]], ['home', [18.6, 7.8]], ['accounts', [7.8, 21.4]],
    ['studio', [25.6, 17.2]], ['marketing', [21.4, 31.6]],
  ],
  lanes: [
    [[-9.6, -4.6], [-7, -4.6]], [[-9.6, 0.6], [-3, 0.6]], [[-9.6, 5.8], [-7, 5.8]], [[-7, -4.6], [-7, 5.8]],
    [[4, 0], [10, 0]], [[0, 4], [0, 11]], [[9.2, 0], [9.2, 21.5]], [[13, 2], [13, 9.4]], [[13, 9.4], [19, 9.4]],
    [[9.2, 18.4], [26, 18.4]], [[23, 18.4], [23, 32]],
  ],
  arrows: [[[-5.5, 0.6], 'x'], [[8, 0], 'x'], [[17.2, 9.4], 'x']],
  order: [[-9.2, 5.35], [-7.45, 5.35], [-7.45, 0.15], [-3.4, 0.15]],
  goods: [[4.4, -0.45], [9.2, -0.45]],
  van: [[13.4, 8.7], [15.1, 8.7]],
  doorstep: [20, 11],
  steps: {
    Amazon: [-15.3, -8.6], eBay: [-15.3, -3.4], Shopify: [-15.3, 1.8], Warehouse: [9.4, -3.6], Delivery: [15.6, 12.6], Customer: [16.6, 6.5],
  },
  boards: { linnworks: [4.7, 4.7], scripts: [2.4, 15.8], odoo: [14.3, 25.3], websites: [30.6, 22.6], marketing: [27, 36.4] },
}
