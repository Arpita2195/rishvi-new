import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const magentoServices: MarketingPage = {
  path: routes.magentoServices,
  seoTitle: 'Magento Development and Support | Rishvi',
  description:
    'Magento shop development, integration, data import and support for online sellers with many products. Talk to Rishvi about your project.',
  title: 'Magento Services',
  parent: { label: 'Website Development', path: routes.websiteDevelopment },
  ctaHeading: 'Plan Your Magento Shop With Us',
  blocks: [
    {
      type: 'split',
      kicker: 'Magento Development',
      heading: 'Magento Shops for Large Product Ranges',
      paragraphs: [
        'Magento is made for online shops with many products, several languages or special requirements. We help you use it well, with **good speed, the right functions and room to grow**.',
        'We build new Magento shops, move existing shops to Magento and improve shops that are already running. Magento offers **more freedom than most other platforms**, but it also needs more technical knowledge. That is why an experienced development partner matters: we plan the setup, connect your other systems and keep the shop up to date.',
      ],
      drawing: 'magento',
    },
    {
      type: 'reasons',
      kicker: 'Magento Development',
      heading: 'Why Work With Rishvi on Magento',
      lead: 'Whether you are planning your first online shop or want to take your present one further, we help you with the right Magento services. These are good reasons to work with us:',
      points: [
        'We treat your shop and customer data confidentially.',
        'We build shops that are easy to use.',
        'You know each step before we change something.',
        'We adapt the shop to the way your customers buy.',
        'We connect Magento with your other systems through APIs.',
      ],
      drawing: 'trust',
    },
    {
      type: 'bento',
      kicker: 'Benefits',
      heading: 'What Magento Can Do for Your Shop',
      items: [
        {
          text: 'Magento handles **large and complex product ranges**, with many variants, categories and prices.',
          drawing: 'catalog',
        },
        {
          text: 'A **one-step checkout** saves your customers from filling in many forms, so fewer of them leave before they pay.',
          drawing: 'oneStep',
        },
        {
          text: 'Manage products, stock, orders and customers in one place and **sell on several channels**.',
          drawing: 'manage',
        },
        {
          text: 'A shop that is quick and clear can reach **better conversion rates**.',
          drawing: 'conversion',
        },
        {
          text: '**Import large amounts of product data** in one go, instead of entering each product by hand.',
          drawing: 'import',
        },
        {
          text: '**Plugins and extensions** add functions for payment, shipping, marketing and more.',
          drawing: 'plugins',
        },
        {
          text: '**Arrange products by dragging them**, save your own views and choose the columns you want to see in each list.',
          drawing: 'dragDrop',
        },
        {
          text: 'Your shop **works on every screen**, from a phone to a large monitor.',
          drawing: 'devices',
        },
      ],
    },
    {
      type: 'others', group: 'platforms',
    },
  ],
}
