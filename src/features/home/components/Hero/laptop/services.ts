import { Boxes, ChartLine, FileCheck, Megaphone, Sparkles, Store, type LucideIcon } from 'lucide-react'
import { routes, type RoutePath } from '@/shared/config/routes'

export type ServiceId = 'marketing' | 'shop' | 'stock' | 'invoice' | 'accounts' | 'agent'

/** The services around the laptop, in the order in which they come out of its screen. */
export const services: readonly { id: ServiceId; name: string; href: RoutePath; Icon: LucideIcon }[] = [
  { id: 'marketing', name: 'Digital Marketing', href: routes.digitalMarketing, Icon: Megaphone },
  { id: 'shop', name: 'Website Development', href: routes.websiteDevelopment, Icon: Store },
  { id: 'stock', name: 'Linnworks', href: routes.linnworks, Icon: Boxes },
  { id: 'invoice', name: 'E-Invoicing', href: routes.ukEInvoicing, Icon: FileCheck },
  { id: 'accounts', name: 'Odoo Partner', href: routes.odooPartner, Icon: ChartLine },
  { id: 'agent', name: 'Linnworks AI Agent', href: routes.linnworksAiAgent, Icon: Sparkles },
]
