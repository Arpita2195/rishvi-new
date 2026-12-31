import { routes, type RoutePath } from '@/shared/config/routes'

export const popular = {
  kicker: 'Linnworks Services',
  heading: 'Popular Linnworks Services',
  lead: 'Offering tailored solutions to meet your unique needs with our featured services.',
  hint: 'Click a card to see more',
  button: 'Learn more about Linnworks',
}

export interface PopularService {
  name: string
  text: string
  /** One line about our experience with it */
  fact?: string
  image: string
  href: RoutePath
}

/** The words of the main Linnworks page */
export const popularServices: readonly PopularService[] = [
  {
    name: 'Macros',
    text: 'Automate repetitive tasks and boost efficiency with custom macros tailored to your needs.',
    fact: '500 macros created',
    image: '/home/products/rules-engine.webp',
    href: routes.macros,
  },
  {
    name: 'Custom Scripts',
    text: 'Enhance workflows and efficiency with custom scripts tailored to your specific needs.',
    fact: '850+ scripts developed',
    image: '/services/automated-flow.webp',
    href: routes.customScripts,
  },
  {
    name: 'Shipping Integrations',
    text: 'Seamlessly connect and optimize your shipping processes with robust integrations.',
    fact: '3 shipping integrations',
    image: '/home/products/hypership-ai.webp',
    href: routes.shippingIntegrations,
  },
  {
    name: 'Channel Integrations',
    text: 'Unify your sales channels with seamless and efficient channel integrations.',
    fact: '8+ channel integrations',
    image: '/home/products/hyper-pos.webp',
    href: routes.channelIntegrations,
  },
  {
    name: 'HyperStock Inventory Management',
    text: 'Optimize stock levels and prevent shortages with HyperStock Inventory Management.',
    image: '/home/products/hyperstock-inventory-management.webp',
    href: routes.hyperstockInventoryManagement,
  },
  {
    name: 'Customization Apps',
    text: 'Enhance your systems with tailored customization apps for unique business needs.',
    fact: '150 customization apps built',
    image: '/home/products/package-splitter.webp',
    href: routes.customizationApps,
  },
]
