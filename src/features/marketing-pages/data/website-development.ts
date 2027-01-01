import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'
import { serviceReviews } from './service-reviews'

export const websiteDevelopment: MarketingPage = {
  path: routes.websiteDevelopment,
  seoTitle: 'Website and Online Shop Development | Rishvi',
  description:
    'Websites and online shops on Shopify, Magento, WooCommerce, BigCommerce and WordPress, built and supported by Rishvi.',
  title: 'Website Development',
  ctaHeading: 'Tell Us About Your New Website',
  blocks: [
    {
      type: 'split',
      kicker: 'Website Development',
      heading: 'Websites and Online Shops for Your Business',
      paragraphs: [
        'We design and build websites and online shops that fit your business goals. The result is **clear, good-looking and easy to use** on every device. We take care of the design, the functions, the connection to your other systems and the launch, and we prepare the site so that search engines can read it well.',
      ],
      drawing: 'website',
    },
    {
      type: 'platforms',
      kicker: 'Services',
      heading: 'Choose the Right Platform for Your Shop',
    },
    {
      type: 'testimonials',
      items: serviceReviews,
    },
  ],
}
