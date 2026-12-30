import { routes } from '@/shared/config/routes'
import type { Product } from '../home.types'

const appWidths = [620, 720, 775, 900, 1240, 1440]
const app = (width: number) => `/linnworks/hyperstock-inventory-management/app-${width}.webp`

export const products: Product[] = [
  {
    id: 'hyperstock-inventory',
    title: 'HyperStock Inventory Management',
    tag: 'Warehouse Suite',
    description:
      'Simplify warehouse operations with smart inventory tracking, stock management and scanning capabilities.',
    href: routes.hyperstockInventoryManagement,
    icon: 'stock',
    picture: {
      kind: 'free',
      image: {
        src: app(1240),
        srcSet: appWidths.map(width => `${app(width)} ${width}w`).join(', '),
        sizes: '(min-width: 1240px) 490px, (min-width: 700px) 520px, calc(100vw - 72px)',
        alt: 'The HyperStock app on three phones: the stock list, the start page and the dashboard',
        width: 1240,
        height: 1020,
      },
    },
  },
  {
    id: 'hyperstock-ai',
    title: 'HyperStock AI',
    tag: 'Inventory Copilot',
    description:
      'An AI-powered inventory assistant that helps businesses understand stock, orders and inventory data.',
    href: routes.hyperstockAiHai,
    icon: 'question',
    picture: {
      kind: 'example',
      image: { src: '/services/assistant-at-desk.webp', alt: 'A woman with a headset works on her laptop', width: 1500, height: 1364 },
      screen: {
        title: 'HyperStock AI',
        question: 'Which products could run out in the next 14 days?',
        rows: [
          { label: 'SKU ABC-123', value: '5 days left' },
          { label: 'SKU ABC-207', value: '9 days left' },
          { label: 'SKU ABC-318', value: '12 days left' },
        ],
      },
    },
  },
  {
    id: 'hypership-ai',
    title: 'HyperShip AI',
    tag: 'Logistics AI',
    description:
      'AI-powered shipping and packaging optimisation to improve shipping efficiency and reduce operational costs.',
    href: routes.hypershipAi,
    icon: 'parcel',
    picture: {
      kind: 'example',
      image: { src: '/home/products/warehouse-robot.webp', alt: 'A robot carries a parcel between the shelves of a warehouse', width: 680, height: 560 },
      screen: {
        title: 'HyperShip AI',
        rows: [
          { label: 'SKU sizes and weights', value: 'Read' },
          { label: 'Carrier rules', value: 'Applied' },
          { label: 'Shipping costs', value: 'Compared' },
          { label: 'Best-fit carrier', value: 'Assigned' },
        ],
      },
    },
  },
  {
    id: 'hyper-pos',
    title: 'Hyper POS',
    tag: 'Omnichannel Retail',
    description:
      'A smart point-of-sale solution that connects retail operations with inventory and order management.',
    href: routes.hyperPosForLinnworks,
    icon: 'till',
    picture: {
      kind: 'photo',
      image: {
        src: '/linnworks/hyper-pos-for-linnworks/assistant.webp',
        alt: 'A customer at the counter of a clothes shop, where a tablet shows the products for sale',
        width: 1500,
        height: 1000,
      },
    },
  },
  {
    id: 'linnworks-ai-agent',
    title: 'Linnworks AI Agent',
    tag: 'Autonomous Ops',
    description:
      'AI-powered operational assistance for inventory monitoring, order management and business workflows.',
    href: routes.linnworksAiAgent,
    icon: 'agent',
    picture: {
      kind: 'example',
      image: { src: '/linnworks/technical-support/support-call.webp', alt: 'A man on the phone at his desk with a laptop', width: 1600, height: 1068 },
      screen: {
        title: 'Morning run',
        rows: [
          { label: 'Stock cover', value: 'Checked' },
          { label: 'Blocked orders', value: 'Grouped' },
          { label: 'Purchase order', value: 'Drafted' },
        ],
        choice: ['Approve', 'Reject'],
      },
    },
  },
  {
    id: 'linnworks-mcp-server',
    title: 'Linnworks MCP Server',
    tag: 'AI Connector',
    description:
      'Connect AI to Linnworks safely: 33 business-ready tools for stock, orders, sales and purchasing, with write access locked down by default.',
    href: routes.linnworksMcpServer,
    icon: 'plug',
    picture: {
      kind: 'example',
      image: { src: '/home/products/connected-laptop.webp', alt: 'Hands on a laptop, with a network of connected systems above it', width: 680, height: 458 },
      screen: {
        title: 'Linnworks tools',
        rows: [
          { label: 'get_low_stock_items', value: 'On' },
          { label: 'get_purchase_orders', value: 'On' },
          { label: 'get_stock_by_location', value: 'On' },
          { label: 'update_stock_levels', value: 'Locked', off: true },
        ],
      },
    },
  },
  {
    id: 'package-splitter',
    title: 'Package Splitter',
    tag: 'On Screen Automation',
    description:
      'Split an order into the number of packages you need while you process it, without leaving the Linnworks screen.',
    href: routes.packageSplitter,
    icon: 'split',
    picture: {
      kind: 'window',
      image: {
        src: '/linnworks/on-screen-automation/package-splitter/step-4.webp',
        alt: 'The Process Order screen of Linnworks with the note: order packaging is split into 2 parts',
        width: 1096,
        height: 823,
      },
    },
  },
  {
    id: 'change-despatch-date',
    title: 'Change Despatch Date',
    tag: 'On Screen Automation',
    description:
      'Select one or many open orders in Linnworks and move their despatch date in a few clicks.',
    href: routes.changeDespatchDate,
    icon: 'calendar',
    picture: {
      kind: 'window',
      image: {
        src: '/linnworks/on-screen-automation/change-despatch-date/step-1.webp',
        alt: 'The open orders of Linnworks with the button Change Despatch Date',
        width: 1024,
        height: 415,
      },
      dialog: {
        src: '/linnworks/on-screen-automation/change-despatch-date/step-2.webp',
        alt: 'The window where the new despatch date is chosen',
        width: 954,
        height: 281,
      },
    },
  },
]
