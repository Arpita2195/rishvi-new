import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const woocommerceDevelopment: MarketingPage = {
  path: routes.woocommerceDevelopment,
  seoTitle: 'WooCommerce Development and Migration | Rishvi',
  description:
    'WooCommerce shops for WordPress websites: design, plugins, migration, payment, shipping and support. Tell Rishvi about your shop.',
  title: 'WooCommerce Development',
  parent: { label: 'Website Development', path: routes.websiteDevelopment },
  ctaHeading: 'Plan Your WooCommerce Shop With Us',
  blocks: [
    {
      type: 'split',
      kicker: 'WooCommerce Development',
      heading: 'WooCommerce Shops for WordPress Websites',
      paragraphs: [
        'WooCommerce turns a WordPress website into an online shop. It is **open-source and can be adapted to almost any business**, which makes it one of the most widely used ecommerce platforms. We plan, design and build your WooCommerce shop and stay with you after the launch.',
        'There are **extensions for almost every need**: payment methods, shipping costs for each country, fraud protection, memberships, subscriptions and taxes. We help you choose the right ones, because every extra plugin also has to be kept up to date.',
      ],
      drawing: 'woocommerce',
    },
    {
      type: 'split',
      heading: 'Why WooCommerce?',
      paragraphs: [
        '**WooCommerce is a good choice** if you already have a WordPress website or want full control over your shop. These are its main advantages.',
      ],
      points: [
        'The basic plugin is free and already has the **tools and functions** you need to start selling.',
        'The **code is open**, so developers can check it, change it and add functions.',
        'It **runs on WordPress**, so you sell through a system you may already know.',
        'A **setup wizard** takes you through the first settings, such as currency, payment and shipping.',
      ],
      drawing: 'wizard',
      flip: true,
    },
    {
      type: 'checklist',
      kicker: 'Features',
      heading: 'Features of WooCommerce',
      items: [
        'Modern & Clean Interface',
        'WordPress Content Integration',
        'Pre-installed payment gateways',
        'Geo-location Support',
        'Automatic Taxes',
        'Cart Settings',
        'Fast Page Loading Speed',
        'Add/Manage Products',
        'Product Types',
        'Shipping Calculations',
        'Flexible Shipping Destinations',
        'Multiple Shipping Methods',
        'Select Customer Address',
        'Search Engine Optimisation',
        'Simplified Coupon System',
        'Product Reviews',
        'Verified Buyer Reviews',
        'Reporting',
      ],
      drawing: 'features',
    },
    {
      type: 'pictures',
      kicker: 'Services',
      heading: 'Our WooCommerce Services',
      items: [
        {
          text: '**Themes, modules and plugins:** we adapt the look and the functions of your shop to your brand and your products.',
          drawing: 'theme',
        },
        {
          text: '**Complete WooCommerce shops:** we build everything from the design to one-click payment, social networks, shipping methods and payment providers.',
          drawing: 'fullShop',
        },
        {
          text: '**Shop design:** our designers plan pages that are clear, match your brand and lead customers to the checkout without detours.',
          drawing: 'designer',
        },
        {
          text: '**Your own extensions:** if no ready-made plugin does what you need, we develop and test one for your shop.',
          drawing: 'extension',
        },
        {
          text: '**Migration:** we move your products, orders and customers from another platform to WooCommerce and test the new shop before it goes live.',
          drawing: 'moving',
        },
        {
          text: '**Maintenance and support:** we keep your shop up to date, fix errors quickly and watch its speed.',
          drawing: 'care',
        },
      ],
    },
    {
      type: 'others', group: 'platforms',
    },
  ],
}
