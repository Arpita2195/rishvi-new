import { routes, type RoutePath } from '@/shared/config/routes'

/** The words of the Customization Apps page, as on rishvi.co.uk/linnworks/customization-apps/ */
export const customizationHub = {
  meta: {
    title: 'Customization Apps | Tailored App Solutions by Rishvi Ltd',
    description:
      'Rishvi Ltd offers expert customization apps to tailor applications to your specific business needs.',
  },
  intro: {
    kicker: 'Customization Apps',
    heading: 'Customization Solutions by Rishvi Ltd: Over 13 Years of Expertise',
    paragraphs: [
      'Third-party apps or customization apps in Linnworks refer to software extensions developed by external parties to enhance the functionality and customization options of the Linnworks platform. At Rishvi Ltd, our experience as a certified Linnworks customization partner spans more than a decade, during which we’ve crafted over 150 tailored solutions to meet the diverse needs of Linnworks users.',
      'Customization apps allow you to tailor software and platforms to meet your specific business needs. These apps enhance functionality, streamline processes, and provide a personalized user experience, ensuring that your tools work exactly how you need them to.',
    ],
  },
  apps: {
    kicker: 'Our App',
    heading: 'Our Customization App for Linnworks',
    lead: 'An app we have already built. Open it to see how it works and how to set it up.',
  },
  about: {
    paragraphs: [
      'Our focus lies in developing customized solutions that enable businesses to achieve automation and efficiency in their operations. Leveraging our deep understanding of Linnworks’ capabilities and our expertise in software development, we work closely with clients to identify their unique requirements and build solutions that align perfectly with their business goals.',
      'Whether it’s automating order processing, streamlining inventory management, or optimizing product listings, our custom-built apps for Linnworks empower businesses to enhance productivity, reduce manual errors, and drive growth. Each solution is meticulously designed and rigorously tested to ensure seamless integration with Linnworks and maximum effectiveness in real-world scenarios.',
    ],
  },
  strengths: [
    {
      title: 'Efficiency Through Integration',
      text: 'The app works with the orders and stock you already have in Linnworks, so there is no second system to keep up to date.',
    },
    {
      title: 'Tailored Solutions for Automation',
      text: 'We start from the step your team does by hand today and build the app around it, with your own rules and exceptions.',
    },
    {
      title: 'Empowering Linnworks Users',
      text: 'Your team spends less time on repeated steps and makes fewer mistakes. We help you install the app and stay available for questions.',
    },
  ],
  faq: { kicker: 'FAQ’s', heading: 'Frequently Asked Questions' },
  questions: [
    {
      title: 'What are customization apps in Linnworks?',
      text: 'They are small apps that add a function to Linnworks that it does not have by itself. An example is our app that lowers the discount of an item in an order.',
    },
    {
      title: 'What types of customization can I do with these apps?',
      text: 'An app can change order details, add a step to your order processing, work with your stock data or connect Linnworks to another system. Tell us which step costs you time and we will tell you whether an app can do it.',
    },
    {
      title: 'Do I need to install anything on my computer or phone?',
      text: 'No. The apps run inside Linnworks, so you use them where you already work with Linnworks.',
    },
    {
      title: 'How do I install a customization app?',
      text: 'In Linnworks, go to Apps, open the Application Store, choose the app and click Install. Then follow the steps on the screen. Our guides show the settings of each app.',
    },
  ],
}

export const customizationCards: { name: string; text: string; href: RoutePath }[] = [
  {
    name: 'Reduce Item’s Discount',
    text: 'Lower item discounts to maintain pricing strategy and profitability',
    href: routes.reduceItemsDiscount,
  },
]
