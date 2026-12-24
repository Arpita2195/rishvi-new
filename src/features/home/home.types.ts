import type { RoutePath } from '@/shared/config/routes'

export type ServiceIcon = 'workflow' | 'boxes' | 'megaphone' | 'code' | 'lightbulb' | 'globe'

export interface Service {
  title: string
  description: string
  linkLabel: string
  href: RoutePath
  icon: ServiceIcon
}

export type ProductId =
  'hypership-ai' | 'hyperstock-ai' | 'hyper-pos' | 'hyperstock-inventory' | 'hyperlook' | 'linnworks-ai-agent'

export interface Product {
  id: ProductId
  title: string
  tag: string
  description: string
  href: RoutePath
  gradient: string
  glow: string
}

export interface NewsItem {
  title: string
  excerpt: string
  href: RoutePath
  bannerLines: string[]
}

export interface Testimonial {
  author: string
  quote: string
}

export type StatIconName = 'projects' | 'specialists' | 'clients' | 'solutions'

export interface Stat {
  value: number
  suffix: string
  label: string
  icon: StatIconName
}

export interface TechnologyCategory {
  name: string
  items: { name: string; logo: string }[]
}

export interface ClientLogo {
  src: string
  aspectRatio?: number
}

export interface Certification {
  image: string
  alt: string
  text: string
}
