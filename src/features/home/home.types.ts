import type { RoutePath } from '@/shared/config/routes'

/** The drawing on the card of a service. */
export type ServiceDrawing = 'stock' | 'automation' | 'apps' | 'growth' | 'laptop' | 'consultation' | 'webShop'

export interface Service {
  title: string
  description: string
  linkLabel: string
  href: RoutePath
  drawing: ServiceDrawing
}

export interface Product {
  id: string
  title: string
  tag: string
  description: string
  href: RoutePath
  icon: 'ship' | 'stock' | 'shop' | 'phone' | 'agent' | 'split' | 'truck' | 'measure' | 'rules'
  /** The place in the photo, from the left in percent, that shows while the product is folded. */
  focus: number
  picture: { src: string; alt: string; width: number; height: number }
}

export interface TechnologyCategory {
  name: string
  items: { name: string; logo: string }[]
}

export interface ClientLogo {
  /** For the alt text; left out where the logo does not say who it is. */
  name?: string
  src: string
  /** Small or pale artwork, which gets more of its tile. */
  faint?: boolean
  aspectRatio?: number
}

