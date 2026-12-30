import type { RoutePath } from '@/shared/config/routes'

export type ServiceIcon = 'workflow' | 'boxes' | 'megaphone' | 'code' | 'lightbulb' | 'globe' | 'macro'

export interface Service {
  title: string
  description: string
  linkLabel: string
  href: RoutePath
  icon: ServiceIcon
  photo: { src: string; alt: string }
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
  src: string
  aspectRatio?: number
}

