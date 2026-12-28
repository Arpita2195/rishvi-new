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
    images: [
      { src: '/linnworks/customization-apps/phone.webp', alt: 'Smartphone home screen showing app icons' },
      {
        src: '/linnworks/customization-apps/laptop.webp',
        alt: 'Laptop showing a project workspace beside a mug of coffee',
      },
    ],
  },
  apps: {
    kicker: 'Our App',
    heading: 'Build Audience and Grow Your Business',
    lead: 'Offering tailored solutions to meet your unique needs with our customization apps.',
  },
  about: {
    paragraphs: [
      'Our focus lies in developing customized solutions that enable businesses to achieve automation and efficiency in their operations. Leveraging our deep understanding of Linnworks’ capabilities and our expertise in software development, we work closely with clients to identify their unique requirements and build solutions that align perfectly with their business goals.',
      'Whether it’s automating order processing, streamlining inventory management, or optimizing product listings, our custom-built apps for Linnworks empower businesses to enhance productivity, reduce manual errors, and drive growth. Each solution is meticulously designed and rigorously tested to ensure seamless integration with Linnworks and maximum effectiveness in real-world scenarios',
    ],
    image: {
      src: '/linnworks/customization-apps/phone.webp',
      width: 1600,
      height: 1067,
      alt: 'Smartphone home screen showing app icons',
    },
  },
  strengths: [
    {
      title: 'Efficiency Through Integration',
      text: 'Our expertise lies in seamlessly integrating shipping carriers into Linnworks, enabling users to generate shipping labels directly from the Linnworks interface without manual intervention. With our custom solutions, users can automate the entire shipping process, from label creation to tracking details update, streamlining operations and saving valuable time.',
    },
    {
      title: 'Tailored Solutions for Automation',
      text: 'We understand that every business has unique shipping requirements. That’s why we work closely with our clients to develop customized shipping integrations that align with their specific needs and workflows. Our solutions are designed to seamlessly connect Linnworks with the user’s preferred shipping carrier, ensuring a smooth and efficient shipping experience.',
    },
    {
      title: 'Empowering Linnworks Users',
      text: 'Our goal is to empower Linnworks users to optimize their shipping processes and drive efficiency. By leveraging our shipping integrations, businesses can reduce manual errors, improve order fulfillment speed, and enhance customer satisfaction. With our proven track record and commitment to delivering high-quality solutions, we’re dedicated to helping Linnworks users connect their shipping carriers seamlessly.',
    },
  ],
  faq: { kicker: 'FAQ’s', heading: 'Frequently Asked Questions' },
  questions: [
    {
      title: 'What are customization apps?',
      text: 'Customization apps allow users to personalize the appearance, functionality, or settings of their devices or applications. This can include changing themes, wallpapers, icons, fonts, and even customizing the behavior of apps or the home screen.',
    },
    {
      title: 'What types of customization can I do with these apps?',
      text: 'Depending on the app, you can customize your home screen layout, app icons, widgets, wallpapers, themes, fonts, notification sounds, and more. Some apps also allow deeper customization like gesture controls and system-wide themes.',
    },
    {
      title: 'Are customization apps available for both Android and iOS?',
      text: 'Yes, but the level of customization available may vary. Android generally offers more flexibility with apps like launchers, widgets, and custom themes. iOS also offers customization apps, but with more restrictions compared to Android.',
    },
    {
      title: 'How do I install a customization app?',
      text: 'You can install customization apps from your device’s app store (Google Play Store for Android or the Apple App Store for iOS). Simply search for the app, download, and install it like any other application.',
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
