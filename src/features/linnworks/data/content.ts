import { routes, type RoutePath } from '@/shared/config/routes'

/** The words of the Macros page, as on rishvi.co.uk/linnworks/macros/ */
export const macrosIntro = {
  kicker: 'Macro',
  heading: 'Macro Automation Solutions by Rishvi Ltd: Over 13 Years of Expertise',
  paragraphs: [
    'At Rishvi Ltd, our proficiency as a certified Linnworks customization partner spans more than a decade, during which we’ve developed over 500 macros to streamline processes and enhance automation within Linnworks.',
    'With our custom solutions, users can automate the entire shipping process, from label creation to tracking details update, streamlining operations and saving valuable time.',
  ],
  images: [
    { src: '/linnworks/macros/index/photo-1.webp', alt: 'Laptop showing macro code beside a mug' },
    { src: '/linnworks/macros/index/photo-2.webp', alt: 'Code on a laptop screen' },
  ],
}

export const apps = {
  kicker: 'Our App',
  heading: 'Build Audience and Grow Your Business',
  lead: 'Offering tailored solutions to meet your unique needs with our Macros App.',
}

export const macroCards: { name: string; text: string; href: RoutePath }[] = [
  {
    name: 'Missing Phone Number and Email',
    text: 'Identify and manage orders with missing phone numbers and emails efficiently',
    href: routes.missingPhoneNumberAndEmail,
  },
  {
    name: 'Print Shipping Label And Save In FTP',
    text: 'Automatically print shipping labels and save them directly to FTP for easy access',
    href: routes.printShippingLabelAndSaveInFtp,
  },
  {
    name: 'Assign Payment Method By Source and SubSource',
    text: 'Assign payment methods based on source and subsource for precise transaction management',
    href: routes.assignPaymentMethodBySource,
  },
  {
    name: 'Shipping Delivery Note',
    text: 'Generate accurate shipping delivery notes for clear and efficient order fulfillment',
    href: routes.shippingDeliveryNote,
  },
  {
    name: 'Mark Order Process Shipping Label Printed',
    text: "Mark orders as 'Shipping Label Printed' for streamlined tracking and processing",
    href: routes.markOrderShippingLabelPrinted,
  },
  {
    name: 'Auto Archive Inventory',
    text: 'Automatically archive inventory for streamlined and up-to-date records management',
    href: routes.autoArchiveInventory,
  },
  {
    name: 'Reduce Item’s Discount',
    text: 'Efficiently manage pricing by reducing item discounts as needed',
    href: routes.reduceItemsDiscount,
  },
  {
    name: 'IOSS Note',
    text: 'Include IOSS notes for smooth cross-border EU transactions and compliance',
    href: routes.iossNote,
  },
  {
    name: 'Auto File Manifest',
    text: 'Automatically file manifests to streamline your shipping process',
    href: routes.autoFileManifest,
  },
  {
    name: 'Amazon Customisation',
    text: 'Amazon Customisation enables tailored listings and automated order handling in Linnworks.',
    href: routes.amazonCustomisation,
  },
  {
    name: 'Order Address Character Replacement',
    text: 'Order Address Character Replacement auto-corrects invalid characters in addresses.',
    href: routes.orderAddressCharacterReplacement,
  },
]

export const macroTypes = {
  kicker: 'Macro',
  heading: 'Macro Automation Solutions',
  text: 'Linnworks macros are small snippets of code or scripts written in C# that automate tasks within the Linnworks system. Linnworks provides an API (Application Programming Interface) that allows developers to interact with and manipulate data within the Linnworks platform. Macros leverage this API to perform various actions such as updating orders, managing inventory, generating reports, and more.',
  lead: 'They are of two types:',
  types: [
    'Rules Engine macros allowing users to run a snippet of the C# code on every open and paid order that gets downloaded into the system.',
    'Scheduled Macros allow users to run the custom C# code on the user defined schedules.',
  ],
}

export const strengths = [
  { title: 'Streamline with macros', text: 'Crafting Linnworks macros for efficient automation and productivity gains' },
  { title: 'Custom automation', text: 'Tailored Linnworks macro solutions for precise automation aligned with client objectives' },
  { title: 'Partner with Rishvi Ltd', text: 'Unlock automation potential with Rishvi Ltd’s tailored macro solutions for Linnworks' },
]

export const faq = { kicker: 'FAQ’s', heading: 'Frequently Asked Questions' }

export const questions = [
  {
    title: '1. Can Rishvi Ltd provide assistance with troubleshooting and resolving issues related to macros in Linnworks?',
    text: 'Yes, we offer troubleshooting and support services to help users resolve issues related to macros in Linnworks. Whether you encounter errors, encounter unexpected behavior, or need assistance with macro functionality, our team is here to help diagnose and address any issues.',
  },
  {
    title: '2. How do Linnworks macros integrate with existing workflows within my business?',
    text: 'Linnworks macros can seamlessly integrate with your existing workflows within the platform. Whether you’re managing orders, updating inventory, or generating reports, macros can be applied to automate tasks and improve efficiency without disrupting your current processes.',
  },
  {
    title: '3. Can Rishvi Ltd assist with optimizing and fine-tuning existing macros for better performance?',
    text: 'Yes, we offer optimization and fine-tuning services for existing macros to ensure they continue to perform efficiently. Our team can review and analyze your current macros, identify areas for improvement, and make any necessary adjustments to enhance performance and functionality.',
  },
  {
    title: '4. How does Rishvi Ltd ensure that macros developed for Linnworks are user-friendly and intuitive?',
    text: 'We prioritize usability and user experience when developing macros for Linnworks. Our team focuses on creating macros that are intuitive to use, with clear instructions and user-friendly interfaces. We also provide training and support to help users become proficient in using macros effectively.',
  },
]

export const video = {
  kicker: 'Watch Now',
  heading: 'Get Amazon Custom / Personalisation information in linnworks orders',
  id: '-0fOul2ImxQ',
  poster: '/linnworks/macros/video-poster.webp',
}
