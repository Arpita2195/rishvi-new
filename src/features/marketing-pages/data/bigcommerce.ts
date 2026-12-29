import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const bigcommerce: MarketingPage = {
  path: routes.bigcommerce,
  seoTitle: 'BigCommerce Development & Customisation | Rishvi Ltd',
  description:
    "Boost your eCommerce sales with Rishvi Ltd's 5-star BigCommerce development services!",
  title: 'Big-Commerce',
  parent: { label: 'Website Development', path: routes.websiteDevelopment },
  blocks: [
    {
      type: 'split',
      kicker: 'Big-Commerce',
      heading: 'Big Commerce for ECommerce',
      points: [
        '**Simple yet attractive themes** have the power to make the interface attractive, intuitive and responsive',
        '**Fully customizable** so you can sell anything, products, services, downloads, events, and more.',
        '**Seamless integration** with multiple currencies and multiple platforms like Amazon, eBay, Facebook, Google Shopping, and more.',
        '**Highly secure online store** with DDOS protection, automatic fraud detection, and PCI level compliance',
        '**Compatibility with SEO** and integrated marketing tools for selling on social media, marketplaces and with email marketing',
        '**Simple checkout**, easy app and payment setup and shipping setup, all with one click',
        '**Fast page speed** and seamless user experience lead to higher conversions and revenue',
        '**Easy to use and understand**, even for ecommerce sellers with limited technical knowledge and skills',
      ],
      drawing: 'bigcommerce',
    },
    {
      type: 'storeMap',
      kicker: 'Services',
      heading: 'Explore Big-Commerce Services',
      items: [
        {
          title: 'Store Design & Development',
          text: 'Leverage our expertise to design modern and engaging online stores that excel in aesthetics, function and performance. Our expertise also extends to developing mobile stores tailored to your needs.',
        },
        {
          title: 'Configuration',
          text: 'Setting up and configuring BigCommerce sites requires specific skills and experience, and we have both. With many years in the industry and a large number of BigCommerce online stores established to date, we are emerging as a trusted name.',
        },
        {
          title: 'Theme Customization',
          text: 'Choose from a wide range of BigCommerce themes or customize them to suit your business needs. We support seamless theme development and customization to ensure your shopping experience.',
        },
        {
          title: 'API Integration',
          text: 'Our professionals make use of the API integration functions of BigCommerce to automate diverse duties along with commerce, publishing, business, etc. and combine a couple of apps with the platform for bringing favored results.',
        },
        {
          title: 'Payment Gateway Integration',
          text: 'Secure and seamless transactions in e-commerce store by connecting different payment gateways to website through payment gateway integration. We can help you set up different payment methods for a comprehensive shopping experience.',
        },
        {
          title: 'Maintenance & Support',
          text: 'Keep your BigCommerce website running with reliable maintenance and support services. We look into bugs and issues as soon as they are reported and fix them as quickly as possible.',
        },
      ],
    },
    {
      type: 'steps',
      kicker: 'Work Process',
      heading: 'Process We Follow',
      items: [
        {
          title: 'Discovery',
          text: 'At the start of the project, we collect and analyze your requirements for a custom Big Commerce store and submit an appropriate proposal.',
          drawing: 'discovery',
        },
        {
          title: 'Planning',
          text: 'Our professionals plan your BigCommerce shop after which assign a group of BigCommerce builders to paintings for your project.',
          drawing: 'planning',
        },
        {
          title: 'Custom Design',
          text: 'Our designers will provide you custom mockups for the internet site pages and proportion them with the consumer for approval.',
          drawing: 'mockup',
        },
        {
          title: 'Store Set-up',
          text: "We install and configure your e-trade shop and code a custom BigCommerce theme, that's when we send for your approval.",
          drawing: 'building',
        },
        {
          title: 'Launching',
          text: 'In the very last step, we join the area to the BigCommerce save and release it for your customers.',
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
