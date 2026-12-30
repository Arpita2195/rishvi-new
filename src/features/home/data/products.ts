import { routes } from '@/shared/config/routes'
import type { Product } from '../home.types'

export const products: Product[] = [
  {
    id: 'hypership-ai',
    title: 'HyperShip AI',
    tag: 'Logistics AI',
    description:
      'AI-powered shipping and packaging optimisation to improve shipping efficiency and reduce operational costs.',
    href: routes.hypershipAi,
    picture: {
      src: '/home/products/hypership-ai.webp',
      alt: 'HyperShip AI chooses the box that fits an order best, beside its settings in Linnworks',
      width: 1170,
      height: 840,
      kind: 'free',
    },
  },
  {
    id: 'hyperstock-ai',
    title: 'HyperStock AI',
    tag: 'Inventory Copilot',
    description:
      'An AI-powered inventory assistant that helps businesses understand stock, orders and inventory data.',
    href: routes.hyperstockAiHai,
    picture: {
      src: '/home/products/hyperstock-ai.webp',
      alt: 'A question to HyperStock AI and its answer with the stock in each place',
      width: 1280,
      height: 993,
      kind: 'free',
    },
  },
  {
    id: 'hyper-pos',
    title: 'Hyper POS',
    tag: 'Omnichannel Retail',
    description:
      'A smart point-of-sale solution that connects retail operations with inventory and order management.',
    href: routes.hyperPosForLinnworks,
    picture: {
      src: '/portfolio/odoo-pos.webp',
      alt: 'The screens of Hyper POS on a monitor',
      width: 1100,
      height: 506,
      kind: 'cover',
    },
  },
  {
    id: 'hyperstock-inventory',
    title: 'HyperStock Inventory Management',
    tag: 'Warehouse Suite',
    description:
      'Simplify warehouse operations with smart inventory tracking, stock management and scanning capabilities.',
    href: routes.hyperstockInventoryManagement,
    picture: {
      src: '/linnworks/hyperstock-inventory-management/app-1240.webp',
      alt: 'The HyperStock app on three phones',
      width: 1240,
      height: 1020,
      kind: 'free',
    },
  },
  {
    id: 'hyperlook',
    title: 'HyperLook for Linnworks',
    tag: 'Revenue BI',
    description:
      'Get meaningful business insights through sales analytics, revenue tracking and operational reporting.',
    href: routes.hyperlookForLinnworks,
    picture: {
      src: '/home/products/hyperlook.webp',
      alt: 'HyperLook on three phones: total sales, the dashboard and orders by country',
      width: 1300,
      height: 892,
      kind: 'free',
    },
  },
  {
    id: 'linnworks-ai-agent',
    title: 'Linnworks AI Agent',
    tag: 'Autonomous Ops',
    description:
      'AI-powered operational assistance for inventory monitoring, order management and business workflows.',
    href: routes.linnworksAiAgent,
    picture: {
      src: '/home/products/linnworks-ai-agent.webp',
      alt: 'The Linnworks AI Agent checks stock and orders and asks for approval',
      width: 1293,
      height: 943,
      kind: 'free',
    },
  },
]
