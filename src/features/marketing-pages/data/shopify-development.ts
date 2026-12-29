import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const shopifyDevelopment: MarketingPage = {
  path: routes.shopifyDevelopment,
  seoTitle: 'Shopify Development | Expert E-Commerce Solutions by Rishvi Ltd',
  description:
    'Rishvi Ltd offers expert Shopify development services to create and enhance your e-commerce store.',
  title: 'Shopify Development',
  parent: { label: 'Website Development', path: routes.websiteDevelopment },
  blocks: [
    {
      type: 'split',
      kicker: 'Shopify Development',
      heading: 'We Offer Personalized Shopify Development Services',
      paragraphs: [
        'Launching e-trade save immediately while not having generation knowledge is less difficult stated than done. However, that is viable with the **ready-to-promote Shopify and Shopify Plus platforms**. Bringing an array of flexible functions out of the box, Shopify developers help to install a hit online save rapid and get it going. Whether you’ve got 10 merchandise or heaps of them, the CMS receives you taken care of out and permits excessive conversions too.',
        'To boost Your E-commerce sales right from the start, we’ve got a mind-set that makes a speciality of the increase of income for the clients. For this reason, we assist them free up new possibilities with Shopify and Shopify Plus e-trade platforms. We set our requirements excessive and make certain that our Shopify specialists in India suit those requirements. For this reason, we’ve got constructed a crew that possesses superior talents and wealthy enjoy in Shopify CMS. We are aware the expectancies of your clients and brings the **maximum optimized e-trade shops** which can be tailor-made to meet them. We open possibilities for companies to beautify their logo cost and preserve it as well. Connect with our Shopify builders and take your commercial enterprise to the subsequent level.',
      ],
      drawing: 'shopify',
    },
    {
      type: 'spotlight',
      drawing: 'admin',
      kicker: 'Shopify Development',
      heading: 'Why Invest in Shopify Development Store?',
      lead: 'The maximum outstanding issue of Shopify that makes it a famous e-trade platform is its basic low renovation cost, simplicity in addition to user-friendliness. Some of its out-of-the-container capabilities include:',
      items: [
        {
          title: 'Online Coupons Ability',
          text: 'Online Coupons Ability lets you create, manage, and track digital coupons effortlessly.',
        },
        {
          title: 'Fully Hosted E-trade Platform',
          text: 'A fully hosted e-trade platform offering seamless online selling and management.',
        },
        {
          title: 'Smooth Customer Management System',
          text: 'Effortlessly manage customers with a smooth, intuitive system.',
        },
        {
          title: 'Easy Product Catalog Management',
          text: 'Streamline operations with easy and efficient product catalog management.',
        },
        {
          title: 'User-Friendly Order Management',
          text: 'Optimize your workflow with a user-friendly order management system.',
        },
        {
          title: 'Mobile App to Manage Your Store',
          text: 'Manage your store on-the-go with a dedicated mobile app.',
        },
        {
          title: 'Support Multiple Payment Gateways',
          text: 'Seamlessly support multiple payment gateways for flexible transactions.',
        },
        {
          title: 'Array of Extension Plug-ins',
          text: 'Enhance functionality with a diverse array of extension plug-ins.',
        },
      ],
    },
    {
      type: 'split',
      kicker: 'Fulfill Requirements',
      heading: 'Fulfill Your Requirements with Shopify Store Setup',
      paragraphs: [
        'Ecommerce selling is all about the way you present your products or services on your online store. The choice of the right ecommerce platform, thus, is one of the most important aspects of the business. With Shopify, you get the opportunity to **build a fully functional store** without spending too much. However, you need to make sure that it aligns with your brand`s image, which makes it necessary to have a custom made design that replicates your persona. Our team of Shopify setup experts starts by understanding your requirements and implementing them as a part of your Shopify setup. With our rich experience, the developer also provides proactive suggestions to improve your understanding of customization. Our team ensures that every aspect of setting up and configuring your Shopify store is done flawlessly.',
      ],
      drawing: 'storeSetup',
      flip: true,
    },
    {
      type: 'steps',
      kicker: 'Work Process',
      heading: 'Shopify Development Work Process',
      items: [
        {
          title: 'Theme Design and Customization',
          text: 'As a professional Shopify developer company, we follow Shopify standards when designing and developing themes from scratch. Check if the developed theme is suitable for your online store and customize it accordingly if necessary.',
          drawing: 'design',
        },
        {
          title: 'Shopify Integration',
          text: 'Our dedicated Shopify experts in India can help you take your ecommerce store to the next level by integrating social login apps, third-party solutions including Amazon, eBay, QuickBooks, and shipping and payment gateways.',
          drawing: 'plugins',
        },
        {
          title: 'Shopify Migration',
          text: 'Shopify migration services are in high demand today because online merchants know the value of their investment in the right ecommerce platform. We plan and test each migration carefully so your store moves to Shopify with as little disruption as possible.',
          drawing: 'import',
        },
        {
          title: 'Shopify App Development',
          text: 'If your Shopify store has more options than what you need to do, we can help you build your Shopify app with custom features. Specializes in developing apps that display and integrate custom features in your Shopify store.',
          drawing: 'module',
        },
        {
          title: 'Shopify Plus Development',
          text: 'Shopify Plus is the perfect choice to run your ecommerce store on the best time and budget. Whether you are a new or existing business, Shopify developers can help you develop a custom store.',
          drawing: 'conversion',
        },
        {
          title: 'Shopify Maintenance, and Support',
          text: 'As a one-stop Shopify development agency, we update our ecommerce store as new versions are released. It also monitors them and provides all the support needed to keep your website running smoothly on the Internet throughout its entire lifecycle.',
          drawing: 'maintenance',
        },
      ],
    },
    {
      type: 'others', group: 'platforms',
    },
  ],
}
