import { routes, type RoutePath } from '@/shared/config/routes'
import type { TextItem } from '@/shared/types/content'
import type { DrawingName } from '../drawings'

export const platformsHeading = 'Website Development Services'
export const platformLink = 'Read More'

export const platforms: readonly (TextItem & { path: RoutePath; drawing: DrawingName })[] = [
  {
    title: 'Shopify Development',
    text: 'Custom Shopify development for a unique, optimized online store.',
    path: routes.shopifyDevelopment,
    drawing: 'shopify',
  },
  {
    title: 'Magento Services',
    text: 'Customized Magento services for scalable eCommerce solutions.',
    path: routes.magentoServices,
    drawing: 'magento',
  },
  {
    title: 'Woocommerce Development',
    text: 'Tailored WooCommerce development for powerful and flexible online stores.',
    path: routes.woocommerceDevelopment,
    drawing: 'woocommerce',
  },
  {
    title: 'Big-Commerce',
    text: 'Robust BigCommerce solutions for scalable and growth-driven online businesses.',
    path: routes.bigcommerce,
    drawing: 'bigcommerce',
  },
  {
    title: 'Wordpress Development',
    text: 'Custom WordPress development for dynamic, user-friendly websites.',
    path: routes.wordpressDevelopment,
    drawing: 'wordpress',
  },
]
