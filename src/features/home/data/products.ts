import { routes } from '@/shared/config/routes'
import type { Product } from '../home.types'

/** The photos come from the product pages of rishvi.co.uk. */
export const products: Product[] = [
  {
    id: 'hyperstock-inventory',
    title: 'HyperStock Inventory Management',
    tag: 'Warehouse Suite',
    description:
      'Simplify warehouse operations with smart inventory tracking, stock management and scanning capabilities.',
    href: routes.hyperstockInventoryManagement,
    icon: 'phone',
    focus: 50,
    picture: { src: '/home/products/hyperstock-inventory-management.webp', alt: 'The HyperStock app on three phones', width: 1400, height: 1160 },
  },
  {
    id: 'hypership-ai',
    title: 'HyperShip AI',
    tag: 'Logistics AI',
    description:
      'AI-powered shipping and packaging optimisation to improve shipping efficiency and reduce operational costs.',
    href: routes.hypershipAi,
    icon: 'ship',
    focus: 67,
    picture: { src: '/home/products/hypership-ai.webp', alt: 'Parcels are packed at a table between shelves full of boxes', width: 1200, height: 800 },
  },
  {
    id: 'hyperstock-ai',
    title: 'HyperStock AI',
    tag: 'Inventory Copilot',
    description:
      'An AI-powered inventory assistant that helps businesses understand stock, orders and inventory data.',
    href: routes.hyperstockAiHai,
    icon: 'stock',
    focus: 78,
    picture: { src: '/home/products/hyperstock-ai.webp', alt: 'A large warehouse with full shelves on both sides', width: 1286, height: 720 },
  },
  {
    id: 'hyper-pos',
    title: 'Hyper POS',
    tag: 'Omnichannel Retail',
    description:
      'A smart point-of-sale solution that connects retail operations with inventory and order management.',
    href: routes.hyperPosForLinnworks,
    icon: 'shop',
    focus: 35,
    picture: { src: '/home/products/hyper-pos.webp', alt: 'A customer at the till of a clothes shop, with the products on a tablet', width: 1500, height: 1000 },
  },
  {
    id: 'linnworks-ai-agent',
    title: 'Linnworks AI Agent',
    tag: 'Autonomous Ops',
    description:
      'AI-powered operational assistance for inventory monitoring, order management and business workflows.',
    href: routes.linnworksAiAgent,
    icon: 'agent',
    focus: 54,
    picture: { src: '/home/products/linnworks-ai-agent.webp', alt: 'A processor with the letters AI on a circuit board', width: 1400, height: 900 },
  },
  {
    id: 'package-splitter',
    title: 'Package Splitter',
    tag: 'On-screen Automation',
    description:
      'Split packages efficiently for streamlined shipping and delivery.',
    href: routes.packageSplitter,
    icon: 'split',
    focus: 50,
    picture: { src: '/home/products/package-splitter.webp', alt: 'Two parcels with labels, one on top of the other', width: 1500, height: 1000 },
  },
  {
    id: 'dhl-de-integration',
    title: 'DHL DE Integration',
    tag: 'Shipping Integration',
    description:
      'The DHL DE integration provides the capability to configure shipping services and print shipping labels through Linnworks.',
    href: routes.dhlDeIntegration,
    icon: 'truck',
    focus: 63,
    picture: { src: '/home/products/dhl-de-integration.webp', alt: 'DHL staff talk beside a yellow DHL van', width: 1500, height: 1000 },
  },
  {
    id: 'volumetric-package',
    title: 'Volumetric Package Automation',
    tag: 'Linnworks Macro',
    description:
      'Auto-verify size limits and assign courier-specific identifiers in Linnworks with ease.',
    href: routes.volumetricPackage,
    icon: 'measure',
    focus: 50,
    picture: { src: '/home/products/volumetric-package.webp', alt: 'A parcel closed with orange tape', width: 1200, height: 800 },
  },
  {
    id: 'rules-engine',
    title: 'Linnworks Automation & Rules Engine',
    tag: 'Order Automation',
    description:
      'Fix complex Linnworks Rules Engine setups and automate manual order work.',
    href: routes.linnworksAutomationRulesEngine,
    icon: 'rules',
    focus: 40,
    picture: { src: '/home/products/rules-engine.webp', alt: 'A blue robot arm at work in a factory', width: 1500, height: 901 },
  },
]
