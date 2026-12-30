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

export type ProductIcon = 'stock' | 'question' | 'parcel' | 'till' | 'agent' | 'plug' | 'split' | 'calendar'

interface ProductPhoto {
  src: string
  alt: string
  width: number
  height: number
  srcSet?: string
  sizes?: string
}

/** A small example screen, drawn as text so that it is sharp at every size. */
export interface ProductScreen {
  title: string
  /** What someone asks the product. */
  question?: string
  rows: { label: string; value?: string; off?: boolean }[]
  /** Words on two buttons, for a product that waits for approval. */
  choice?: [string, string]
}

/** `photo` fills the frame, `free` stands on the background, `window` is a screenshot of Linnworks. */
export type ProductPicture =
  | { kind: 'photo' | 'free'; image: ProductPhoto }
  | { kind: 'window'; image: ProductPhoto; dialog?: ProductPhoto }
  | { kind: 'example'; image: ProductPhoto; screen: ProductScreen }

export interface Product {
  id: string
  title: string
  tag: string
  description: string
  href: RoutePath
  icon: ProductIcon
  picture: ProductPicture
}

export interface TechnologyCategory {
  name: string
  items: { name: string; logo: string }[]
}

export interface ClientLogo {
  src: string
  aspectRatio?: number
}

