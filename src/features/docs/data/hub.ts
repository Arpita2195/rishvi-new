import { Boxes, Plug, Truck, type LucideIcon } from 'lucide-react'

export const title = 'Docs'
export const kicker = 'Documentation'
/** The description of the live page. */
export const lead =
  'Setup guides and user manuals for our Linnworks macros, integrations, apps, Odoo services and ecommerce development.'

/** The place of a category on the page: /docs/#odoo-services */
export const categoryId = (name: string) => name.toLowerCase().replaceAll(' ', '-')

/** The categories in the order of the live page. Their guides are the files in content/docs/. */
export const categories: readonly { name: string; Icon: LucideIcon }[] = [
  { name: 'Shipping Integration', Icon: Truck },
  { name: 'Odoo Services', Icon: Boxes },
  { name: 'Linnworks Integration', Icon: Plug },
]
