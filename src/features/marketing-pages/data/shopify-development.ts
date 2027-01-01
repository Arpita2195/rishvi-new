import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const shopifyDevelopment: MarketingPage = {
  path: routes.shopifyDevelopment,
  seoTitle: 'Shopify Development, Migration and Apps | Rishvi',
  description:
    'Shopify and Shopify Plus shop design, migration, apps, integrations and support from Rishvi. See what we do and how a project runs.',
  title: 'Shopify Development',
  parent: { label: 'Website Development', path: routes.websiteDevelopment },
  ctaHeading: 'Plan Your Shopify Shop With Us',
  blocks: [
    {
      type: 'split',
      kicker: 'Shopify Development',
      heading: 'Shopify Shops Designed Around Your Products',
      paragraphs: [
        'Opening an online shop is hard work if you have no technical knowledge. **Shopify and Shopify Plus** make it easier, because hosting, checkout and product management are already included. This works for a shop with 10 products as well as for one with thousands.',
        'We design and build online shops on Shopify and Shopify Plus that are made to sell. Our Shopify specialists in India set up your shop, adapt the theme to your brand and connect the apps and systems you need. We plan every shop around what your customers expect, so they find the right product quickly and can pay without detours. The result is a **fast, well-organised online shop** that you can manage yourself and that can grow with your business.',
      ],
      drawing: 'shopify',
    },
    {
      type: 'spotlight',
      drawing: 'admin',
      kicker: 'Shopify Development',
      heading: 'Why Choose Shopify for Your Online Shop?',
      lead: 'Shopify is popular because it is easy to use and needs little maintenance. These functions are included or can be added with an app:',
      items: [
        {
          title: 'Discount Codes',
          text: 'Create discount codes and see how often customers use them.',
        },
        {
          title: 'Hosting Included',
          text: 'Shopify runs your shop on its own servers, so you do not need separate hosting.',
        },
        {
          title: 'Customer Management',
          text: 'See the details and past orders of every customer in one place.',
        },
        {
          title: 'Product Management',
          text: 'Add products with pictures, sizes and prices, and group them in collections.',
        },
        {
          title: 'Order Management',
          text: 'See new, paid and sent orders at a glance and work through them.',
        },
        {
          title: 'Mobile App',
          text: 'Check orders and change products from your phone.',
        },
        {
          title: 'Many Payment Methods',
          text: 'Offer cards, PayPal and other payment methods at the checkout.',
        },
        {
          title: 'Apps for Extra Functions',
          text: 'Add functions such as reviews, subscriptions or bookings with apps.',
        },
      ],
    },
    {
      type: 'split',
      kicker: 'Shop Setup',
      heading: 'Shopify Setup From the First Product to the Checkout',
      paragraphs: [
        'Customers judge a shop by how it presents its products. Shopify lets you **build a complete shop** without a large budget, but it should still look like your brand and not like a template. We start with your products, your customers and your way of working. Then we set up the shop, suggest improvements and test every step, from the product page to the order confirmation.',
      ],
      drawing: 'storeSetup',
      flip: true,
    },
    {
      type: 'steps',
      kicker: 'Our Work',
      heading: 'What We Do for Your Shopify Shop',
      items: [
        {
          title: 'Theme Design and Customization',
          text: 'We design your shop on the Shopify standards, either from scratch or with a ready-made theme that we adapt to your brand.',
          drawing: 'design',
        },
        {
          title: 'Shopify Integration',
          text: 'We connect your shop with Amazon, eBay, QuickBooks, shipping and payment providers, and other systems you work with.',
          drawing: 'plugins',
        },
        {
          title: 'Shopify Migration',
          text: 'Shopify migration services are in high demand today because online merchants know the value of their investment in the right ecommerce platform. We plan and test each migration carefully so your store moves to Shopify with as little disruption as possible.',
          drawing: 'import',
        },
        {
          title: 'Shopify App Development',
          text: 'If you need a function that no ready-made app offers, we build a Shopify app for your shop.',
          drawing: 'module',
        },
        {
          title: 'Shopify Plus Development',
          text: 'Shopify Plus is made for larger shops with many orders. We set it up for new shops or move your existing shop to it.',
          drawing: 'conversion',
        },
        {
          title: 'Shopify Maintenance and Support',
          text: 'After the launch we keep the theme and the apps up to date, watch for problems and help you with changes.',
          drawing: 'maintenance',
        },
      ],
    },
    {
      type: 'others', group: 'platforms',
    },
  ],
}
