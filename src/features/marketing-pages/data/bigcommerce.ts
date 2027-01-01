import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const bigcommerce: MarketingPage = {
  path: routes.bigcommerce,
  seoTitle: 'BigCommerce Development and Customisation | Rishvi',
  description:
    'BigCommerce shop design, development and customisation for online sellers, from first plan to launch and support.',
  title: 'BigCommerce Development',
  parent: { label: 'Website Development', path: routes.websiteDevelopment },
  ctaHeading: 'Plan Your BigCommerce Shop With Us',
  blocks: [
    {
      type: 'split',
      kicker: 'BigCommerce',
      heading: 'BigCommerce for Growing Online Shops',
      points: [
        '**Simple and attractive themes** that are easy to use on every device',
        '**Flexible enough to sell anything:** products, services, downloads, events and more',
        '**Several currencies and channels**, such as Amazon, eBay, Facebook and Google Shopping',
        '**Secure shop** with protection against attacks, fraud checks and PCI compliance',
        '**Good basis for SEO**, with tools for social media, marketplaces and email marketing',
        '**Simple checkout** and quick setup of apps, payment and shipping',
        '**Fast pages**, which help more visitors become customers',
        '**Easy to manage**, even with little technical knowledge',
      ],
      drawing: 'bigcommerce',
    },
    {
      type: 'storeMap',
      kicker: 'Services',
      heading: 'Our BigCommerce Services',
      items: [
        {
          title: 'Store Design & Development',
          text: 'We design and build online shops that look good, work well and load fast, on phones as well as on large screens.',
        },
        {
          title: 'Configuration',
          text: 'We set up your BigCommerce shop properly from the start: products, taxes, shipping, payment and user rights.',
        },
        {
          title: 'Theme Customization',
          text: 'Choose one of the BigCommerce themes and we adapt it to your brand, or we develop your own.',
        },
        {
          title: 'API Integration',
          text: 'We connect BigCommerce with your other systems through its API, so orders, stock and product data do not have to be copied by hand.',
        },
        {
          title: 'Payment Gateway Integration',
          text: 'We connect the payment methods your customers expect and test them before the shop opens.',
        },
        {
          title: 'Maintenance & Support',
          text: 'We look into errors as soon as you report them and keep your BigCommerce shop running.',
        },
      ],
    },
    {
      type: 'steps',
      kicker: 'Work Process',
      heading: 'How Your BigCommerce Project Runs',
      items: [
        {
          title: 'Discovery',
          text: 'We collect your requirements for the shop and send you a suitable proposal.',
          drawing: 'discovery',
        },
        {
          title: 'Planning',
          text: 'We plan the shop and choose the developers who will work on your project.',
          drawing: 'planning',
        },
        {
          title: 'Custom Design',
          text: 'Our designers show you drafts of the pages. We start building once you approve them.',
          drawing: 'mockup',
        },
        {
          title: 'Shop Setup',
          text: 'We set up the shop, build the theme and send you a preview for approval.',
          drawing: 'building',
        },
        {
          title: 'Launch',
          text: 'We connect your domain with the BigCommerce shop and open it for your customers.',
          drawing: 'open',
        },
      ],
      row: true,
    },
    {
      type: 'others', group: 'platforms',
    },
  ],
}
