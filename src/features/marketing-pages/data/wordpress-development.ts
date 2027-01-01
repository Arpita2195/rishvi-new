import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const wordpressDevelopment: MarketingPage = {
  path: routes.wordpressDevelopment,
  seoTitle: 'WordPress Development for Business Websites | Rishvi',
  description:
    'WordPress design, development, migration, updates and support for company websites and online shops. Tell Rishvi what your site should do.',
  title: 'WordPress Development',
  parent: { label: 'Website Development', path: routes.websiteDevelopment },
  ctaHeading: 'Plan Your WordPress Website With Us',
  blocks: [
    {
      type: 'split',
      kicker: 'WordPress Development',
      heading: 'WordPress Websites Built for Your Business',
      paragraphs: [
        'We have been building WordPress websites for two decades, from a small company site to an online shop with WooCommerce. You get a complete service from one team: design, development, testing and support, with a **quick turnaround time**. Our developers build the site so that you can change texts and pictures yourself.',
        'WordPress is easy to use and can grow with you. Thousands of plugins add functions such as forms, bookings or a shop, and **a large worldwide community** keeps improving it. We help you choose what you need and leave out what would only slow the site down.',
      ],
      drawing: 'wordpress',
    },
    {
      type: 'mosaic',
      kicker: 'Services',
      heading: 'WordPress Services We Offer',
      lead: 'From a new design to plugins, speed and search engine optimisation: these are the WordPress tasks we take on for you.',
      items: [
        {
          title: 'WordPress SEO',
          text: 'We help search engines understand your site: clear page titles, useful texts, fast loading and a clean structure. We also check which searches your customers use and where your competitors appear.',
          drawing: 'seo',
        },
        {
          title: 'WordPress Support',
          text: 'We take care of plugins, updates, migrations, staging sites and troubleshooting. You have a contact who knows your website when something stops working.',
          drawing: 'support',
        },
        {
          title: 'WordPress Design',
          text: 'From a simple blog or brochure site to a large website, we design pages that fit your brand and are easy to use on a phone as well as on a laptop.',
          drawing: 'design',
        },
        {
          title: 'WordPress Customization',
          text: 'We adapt your theme and connect plugins and modules from other providers, so the website works the way your business needs it to.',
          drawing: 'customization',
        },
        {
          title: 'Module Development',
          text: 'We build your own WordPress modules. One example is a website whose texts come from WordPress while the products come from a Magento shop.',
          drawing: 'module',
        },
        {
          title: 'Updates and Security',
          text: 'An old version of WordPress or a plugin is an open door for attacks. We update both safely, test the site afterwards and help you keep it clean.',
          drawing: 'upgrade',
        },
        {
          title: 'WordPress Repair and Maintenance',
          text: 'Does your website show errors, load slowly or no longer open? We find the cause, repair it and keep the site in good condition afterwards.',
          drawing: 'maintenance',
        },
      ],
    },
    {
      type: 'others', group: 'platforms',
    },
  ],
}
