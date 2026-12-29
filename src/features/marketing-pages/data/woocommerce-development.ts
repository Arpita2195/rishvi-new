import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const woocommerceDevelopment: MarketingPage = {
  path: routes.woocommerceDevelopment,
  seoTitle: 'WooCommerce Development | Rishvi Ltd',
  description:
    'Rishvi Ltd specializes in WooCommerce development, offering custom e-commerce solutions to enhance your online store.',
  title: 'WooCommerce Development',
  parent: { label: 'Website Development', path: routes.websiteDevelopment },
  blocks: [
    {
      type: 'split',
      kicker: 'WooCommerce Development',
      heading: 'WooCommerce Development Services',
      paragraphs: [
        'WooCommerce is one the most powerful ecommerce platform empowering more than 1.5 active online stores. As technology is transforming the way we conduct business, more and more traditional brickandmortar stores are moving online. Increased reach and options to scale are the major factors that have led to an increased number of ecommerce businesses. When it comes to building a robust, fullfledged ecommerce store, there is no better option than WooCommerce. WooCommerce is an **opensource, scalable, and fully customizable** platform built for WordPress sites.',
        'WooCommerce comes with a plethora of **legit extensions or accessories** along with fee gateways and transport calculators in your particular country, anti-fraud, club machine management, subscription management, superior tax calculators, and plenty of more.',
      ],
      drawing: 'woocommerce',
    },
    {
      type: 'split',
      heading: 'Why WooCommerce?',
      paragraphs: [
        '**WooCommerce is a great desire** for organizations and those who need to construct their on-line keep both from scratch and from the present Word Press internet site or blog. Here are a number of the blessings WooCommerce gives to its users.',
      ],
      points: [
        'WooCommerce is a unfastened e-trade plugin this is empowered with a **strong set of equipment and functions** had to get started.',
        'WooCommerce has an **open-supply code base** this means that the code is loose to view, use, modify, and make contributions towards.',
        'Since WooCommerce is **powered with the aid of using WordPress**, it permits WordPress internet site proprietors to promote on-line thru a platform they already realize and love.',
        'WooCommerce goals at making the system of launching an internet keep as brief and smooth as possible. It gives a **smooth on boarding wizard** that courses you all through the complete setup in much less than 5 minutes.',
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
        'Cart Behavior',
        'Fast Page Loading Speed',
        'Add/Manage Products',
        'Product Types',
        'Shipping Calculations',
        'Flexible Shipping Destinations',
        'Multiple Shipping Methods',
        'Select Customer Address',
        'Search Engine Optimization',
        'Simplified Coupon System',
        'Product Reviews',
        'Owner Verification',
        'Reporting',
      ],
      drawing: 'features',
    },
    {
      type: 'pictures',
      kicker: 'Services',
      heading: 'Explore WooCommerce Services',
      items: [
        {
          text: 'We comprise custom functionalities for the web shops to suit the client`s necessities to perfection. Avail our WooCommerce internet site customization offerings for **themes, modules, and plugins** to increase the competencies and functionalities in addition to get the preferred appearance and sense of your e-trade store.',
          drawing: 'theme',
        },
        {
          text: 'We are extending all the features you need to develop a successful online store. We handle **all aspects of WooCommerce ecommerce development**, from attractive design to integration of features such as one-click payments, social networks, shipping methods, payment gateways, and more.',
          drawing: 'fullShop',
        },
        {
          text: 'Our WooCommerce developers are adept on the artwork of designing distinguished e-trade websites. Leveraging the bendy nature of WooCommerce, our **innovative UX/UI designer’s layout** custom designed WooCommerce issues that upload a visible enchantment to the web keep and fee to the business.',
          drawing: 'designer',
        },
        {
          text: 'As WooCommerce experts, we understand the importance of providing customer-centric solutions that meet customer needs and expectations. We are specialized in developing **custom extensions and plugins** that are bug-free and enrich your online store with desired features.',
          drawing: 'extension',
        },
        {
          text: 'We offer **steady and clean migration** in your current e-trade keep from every other platform to WooCommerce. We make certain that the whole manner is accomplished in a glitch-unfastened way preserving your current products, orders, and clients steady, and in the shortest time-frame.',
          drawing: 'moving',
        },
        {
          text: 'Our professional group provides dependable **ongoing upkeep and support services** for your WooCommerce store. We make certain that its miles constantly up and running, with instantaneously decision of insects and overall performance issues, in order that it constantly supplies the excellent consumer studies in any respect times.',
          drawing: 'care',
        },
      ],
    },
    {
      type: 'others', group: 'platforms',
    },
  ],
}
