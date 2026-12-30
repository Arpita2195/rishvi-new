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
  picture: {
    src: string
    alt: string
    width: number
    height: number
    /** Fills the frame, or stands free on the background. */
    kind: 'cover' | 'free'
  }
}

export interface TechnologyCategory {
  name: string
  items: { name: string; logo: string }[]
}

export interface ClientLogo {
  src: string
  aspectRatio?: number
}

