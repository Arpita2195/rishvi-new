import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const magentoServices: MarketingPage = {
  path: routes.magentoServices,
  seoTitle: 'Magento Services | Expert Development and Support by Rishvi Ltd',
  description:
    'Rishvi Ltd offers expert Magento services, including development, integration, and support for your e-commerce needs.',
  title: 'Magento Services',
  parent: { label: 'Website Development', path: routes.websiteDevelopment },
  blocks: [
    {
      type: 'split',
      kicker: 'Magento Development',
      heading: 'Explore the Magento benefits with us!',
      paragraphs: [
        'Invest in Magento development services to give your ecommerce business an edge. The launch of the Magento opens up new opportunities for online stores with **faster performance, more features and more scalability**. Explore the potential of this latest version of the platform and provide your customers with an enhanced shopping experience.',
        'Perfect choice for Your Ecommerce business as a platform, Magento has evolved over the years, providing enhancements and feature updates from time to time. The biggest leap since launch has been in the form of the release of Magento. In fact, this new version has **revolutionized ecommerce development** with all its advanced features. It’s no surprise that companies looking to enter the e-commerce market are more interested in developing Magento than investing in developing new stores from scratch. Therefore, a development partner with Magento experience is required. If you are looking for a partner, trust to help you create a Magento store for your online business.',
      ],
      drawing: 'magento',
    },
    {
      type: 'reasons',
      kicker: 'Magento Development',
      heading: 'Trusted Magento Development Company',
      lead: 'Whether you’re simply making plans to step into the e-trade area or need to take your jogging save to the subsequent level, we’re there to help you with adapt Magento services. Here are a few motives which you have to select us as your Magento improvement partner:',
      points: [
        'Enhanced Data security and confidentiality.',
        'Develop user-friendly websites.',
        'Streamlined customization process.',
        'Deliver customized shopping experience for the shopper’s.',
        'Offer integration with APIs and other codes seamlessly.',
      ],
      drawing: 'trust',
    },
    {
      type: 'bento',
      kicker: 'Benefits',
      heading: 'Explore the Magento benefits with us!',
      items: [
        {
          text: 'Magento is capable of handling a wide range of complexities that most of the ecommerce businesses face in the current scenario. It aims to deliver **unmatched shopping experiences** by saving time and effort needed for marketing.',
          drawing: 'catalog',
        },
        {
          text: 'Magento’s **one-step checkout feature** shortens and simplifies the checkout process, making the checkout process simple and convenient for users who don’t need to fill out too many fields and forms to complete a transaction.',
          drawing: 'oneStep',
        },
        {
          text: 'Easily manage products, inventory, orders, and customers and **sell products across multiple channels** with Magento’s extensive capabilities.',
          drawing: 'manage',
        },
        {
          text: 'Easy management provides **better conversion rates**, attracting more customers.',
          drawing: 'conversion',
        },
        {
          text: '**Import an exceptionally huge quantity of statistics** in only mins without ready at checkout time or on the again office. Upload a gaggle of merchandise while not having to spend hours for the technique to be completed.',
          drawing: 'import',
        },
        {
          text: 'With amazing features, **advanced plugins and extensions** that integrate seamlessly, Magento has earned the status of the world’s most popular e-commerce platform for businesses of all sizes across different segments.',
          drawing: 'plugins',
        },
        {
          text: 'Handy features include **drag and drop reordering**, custom views, flexible data grids, configurable columns, and more to create a beautiful, tailor-made website that is selectively designed to convert.',
          drawing: 'dragDrop',
        },
        {
          text: 'Magento creates **fully responsive websites** that allow customers to browse your website and enjoy a great user experience on a cross-platform portable mobile device or desktop.',
          drawing: 'devices',
        },
      ],
    },
    {
      type: 'others', group: 'platforms',
    },
  ],
}
