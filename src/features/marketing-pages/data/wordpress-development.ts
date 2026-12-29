import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const wordpressDevelopment: MarketingPage = {
  path: routes.wordpressDevelopment,
  seoTitle: 'WordPress Development | Custom Website Solutions by Rishvi Ltd',
  description:
    'Rishvi Ltd offers expert WordPress development services, providing custom website design and development tailored to your business needs.',
  title: 'WordPress Development',
  parent: { label: 'Website Development', path: routes.websiteDevelopment },
  blocks: [
    {
      type: 'split',
      kicker: 'WordPress Development',
      heading: 'We provide tailored WordPress Development Services',
      paragraphs: [
        'We are one of the identified WordPress improvement corporations around the world and had been on this commercial enterprise for two decades. We delight ourselves in furnishing a one-forestall answer with higher than common WordPress improvement administrations at a **quick turnaround time**. Our professional organization of WordPress builders has the instinct of handing over out-of-the-container internet answers using modern day WordPress innovation.',
        'WordPress is one of the simplest and maximum effective content material control structures that include several capabilities to make your revel in captivating and appealing. It continues **a global network that will help you** 24*7. Numerous plug-in are to be had to feature capabilities in your site. We provide WordPress improvement and answers at cost-powerful costs and high-stop answers.',
      ],
      drawing: 'wordpress',
    },
    {
      type: 'mosaic',
      kicker: 'Services',
      heading: 'WordPress Services We Offer',
      lead: 'We give all viable wordpress offerings starting from custom wordpress subject matter development , plugin customization, wordpress pace optimization, SEO, and integration with third party modules and alertness like Facebook Apps to your WordPress website.',
      items: [
        {
          title: 'WordPress SEO',
          text: 'Follow the latest strategies and best practices to improve your web index website. We are working to increase the rank of our website through on-page and off-page SEO. Handles relevant keywords, valuable content, website load times, competitive searches, website backlinks, and more.',
          drawing: 'seo',
        },
        {
          title: 'WordPress Support',
          text: 'We provide high quality WordPress support services. Our services include website design customization, plugins, updates, migrations, staging, maintenance and troubleshooting. Our developers have many years of experience in technical support and keeping websites updates.',
          drawing: 'support',
        },
        {
          title: 'WordPress Design',
          text: 'Design stays our essential focus. We provide WordPress complete provider that consists of a easy blog, brochure, static internet site to a complicated solution. We preserve aesthetic cost and capability of the internet site together with forte to face out from the crowd.',
          drawing: 'design',
        },
        {
          title: 'WordPress Customization',
          text: 'WordPress customization is achieved in keeping with our client’s requirements. Our developers do it like a chunk of artwork and seamlessly integrates 3rd party plugin and module for your web website online certainly and perfectionally.',
          drawing: 'customization',
        },
        {
          title: 'Module Development',
          text: 'We create web sites wherein content material flows in from WordPress and Products get seamlessly incorporated from the Magento Store giving your internet site a superb blend of technologies.',
          drawing: 'module',
        },
        {
          title: 'Upgradation Services',
          text: 'A web page without protection is existence without breath for us. So we recognize its significance and we offer excessive user-cease protection ranges on your web page. From maintaining web page unfastened from virus attack hire us for all wordpress and plug-in upgradation.',
          drawing: 'upgrade',
        },
        {
          title: 'WordPress Maintenance and Support',
          text: 'For all the errors and problems related to your existing wordpress website, our team of experts is always ready to help you with their experience to help you out of your trap. Hire us and we’ll fix your WordPress site and get it working properly.',
          drawing: 'maintenance',
        },
      ],
    },
    {
      type: 'others', group: 'platforms',
    },
  ],
}
