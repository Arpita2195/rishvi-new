import { routes } from '@/shared/config/routes'
import type { Product } from '../home.types'

export const products: Product[] = [
  {
    id: 'hypership-ai',
    title: 'HyperShip AI',
    tag: 'Logistics AI',
    description:
      'AI-powered shipping and packaging optimisation to improve shipping efficiency and reduce operational costs.',
    href: routes.hypershipAiUserManualForLinnworks,
    gradient: 'linear-gradient(128deg, #3a72c8 0%, #4a79d1 48%, #6e5ec7 100%)',
    glow: 'rgba(58, 114, 200, 0.36)',
  },
  {
    id: 'hyperstock-ai',
    title: 'HyperStock AI',
    tag: 'Inventory Copilot',
    description:
      'An AI-powered inventory assistant that helps businesses understand stock, orders and inventory data.',
    href: routes.hyperstockAiHai,
    gradient: 'linear-gradient(128deg, #4a79d1 0%, #6e5ec7 48%, #8c56c2 100%)',
    glow: 'rgba(110, 94, 199, 0.36)',
  },
  {
    id: 'hyper-pos',
    title: 'Hyper POS',
    tag: 'Omnichannel Retail',
    description:
      'A smart point-of-sale solution that connects retail operations with inventory and order management.',
    href: routes.hyperPosForLinnworks,
    gradient: 'linear-gradient(128deg, #6e5ec7 0%, #8c56c2 50%, #9d52bd 100%)',
    glow: 'rgba(140, 86, 194, 0.36)',
  },
  {
    id: 'hyperstock-inventory',
    title: 'HyperStock Inventory Management',
    tag: 'Warehouse Suite',
    description:
      'Simplify warehouse operations with smart inventory tracking, stock management and scanning capabilities.',
    href: routes.hyperstockInventoryManagement,
    gradient: 'linear-gradient(128deg, #3a72c8 0%, #4a79d1 52%, #6e5ec7 100%)',
    glow: 'rgba(74, 121, 209, 0.36)',
  },
  {
    id: 'hyperlook',
    title: 'HyperLook for Linnworks',
    tag: 'Revenue BI',
    description:
      'Get meaningful business insights through sales analytics, revenue tracking and operational reporting.',
    href: routes.hyperlookForLinnworks,
    gradient: 'linear-gradient(128deg, #4a79d1 0%, #6e5ec7 44%, #9d52bd 100%)',
    glow: 'rgba(110, 94, 199, 0.36)',
  },
  {
    id: 'linnworks-ai-agent',
    title: 'Linnworks AI Agent',
    tag: 'Autonomous Ops',
    description:
      'AI-powered operational assistance for inventory monitoring, order management and business workflows.',
    href: routes.linnworksAiAgent,
    gradient: 'linear-gradient(128deg, #3a72c8 0%, #6e5ec7 54%, #8c56c2 100%)',
    glow: 'rgba(110, 94, 199, 0.36)',
  },
]
