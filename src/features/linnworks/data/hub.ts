import type { Stat } from '@/shared/config/stats'
import { routes, type RoutePath } from '@/shared/config/routes'
import type { Feature } from '../linnworks.types'

const card = (name: string, text: string, href: RoutePath) => ({ name, text, href })
const achievement = (title: string, text: string): Feature => ({ title, points: [text] })

/** The words of the main Linnworks page, as on rishvi.co.uk/linnworks/ */
export const hub = {
  meta: {
    title: 'Linnworks Integration, Automation and Support | Rishvi Ltd',
    description:
      'Linnworks integrations, macros, custom scripts and automation for UK e-commerce businesses, from a Linnworks partner established in 2013. Book a free audit.',
  },
  intro: {
    kicker: 'Linnworks App',
    heading: 'Linnworks Certified Partner',
    paragraphs: [
      'Rishvi Ltd is proud to be recognized as a Linnworks Certified Partner, demonstrating our expertise and commitment to excellence in providing tailored solutions for Linnworks users.',
    ],
    action: { label: 'Learn More About Linnworks Custom', href: 'https://linnworkscustom.com/' },
    images: [{ src: '/linnworks/hub/partner.webp', alt: 'Linnworks' }],
  },
  services: {
    kicker: 'Linnworks Services',
    heading: 'Linnworks Solutions by Us\u00a0: Over 13 Years of Expertise',
    lead: 'Offering tailored solutions to meet your unique needs with our featured services.',
  },
  cards: [
    card('Macros', 'Automate repetitive tasks and boost efficiency with custom macros tailored to your needs.', routes.macros),
    card('Custom Scripts', 'Enhance workflows and efficiency with custom scripts tailored to your specific needs.', routes.customScripts),
    card('Shipping Integrations', 'Seamlessly connect and optimize your shipping processes with robust integrations.', routes.shippingIntegrations),
    card('On Screen Automation', 'Automate repetitive tasks with on-screen automation for increased efficiency.', routes.onScreenAutomation),
    card('Channel Integrations', 'Unify your sales channels with seamless and efficient channel integrations.', routes.channelIntegrations),
    card('Customization Apps', 'Enhance your systems with tailored customization apps for unique business needs.', routes.customizationApps),
    card('HyperStock Inventory Management', 'Optimize stock levels and prevent shortages with HyperStock Inventory Management.', routes.hyperstockInventoryManagement),
    card('Revolutionizing Inventory Management', 'Transform your inventory control with revolutionary solutions for efficiency and accuracy.', routes.revolutionizingInventoryManagement),
    card('HyperLook For Linnworks', 'Gain deep insights and optimize performance with HyperLook for Linnworks.', routes.hyperlookForLinnworks),
    card('DHL DE Integration', 'Streamline your shipping with seamless DHL DE integration for efficient delivery management.', routes.dhlDeIntegration),
    card('Convert Channel Notes to External Notes', 'Effortlessly convert channel notes to external notes for consistent communication.', routes.convertChannelNotesToExternalNotes),
  ],
  faq: { kicker: 'FAQ’s', heading: 'Frequently Asked Questions' },
  questions: [
    { title: 'What services does Rishvi Ltd provide as a certified Linnworks customization partner?', text: 'As a certified Linnworks customization partner, Rishvi Ltd offers a range of services including custom workflows, SQL custom scripts, macros, shipping integrations, and more. Our expertise spans over 13 years, during which we’ve developed tailored solutions to meet the diverse needs of Linnworks users.' },
    { title: 'Can Rishvi Ltd assist with SQL custom scripts for Linnworks?', text: 'Absolutely! We’ve developed over 850 SQL custom scripts for Linnworks users to generate customized reports, analyze data, and make informed business decisions. Our scripts are tailored to your specific reporting needs and designed to provide actionable insights to drive growth and efficiency.' },
    { title: "What advantages do Rishvi Ltd's shipping integrations offer for Linnworks users?", text: 'Our shipping integrations enable Linnworks users to generate shipping labels directly from the Linnworks interface without any manual work. We’ve developed more than 5 shipping integrations, allowing users to streamline the entire shipping process, from label creation to tracking details update, and achieve automation and efficiency in their operations.' },
    { title: 'How can custom workflows benefit my business within Linnworks?', text: 'Custom workflows in Linnworks allow businesses to automate processes, synchronize data, and optimize operations to align with their specific requirements and objectives. Whether it’s automating order processing, managing inventory, or generating custom reports, we can design workflows that streamline your workflows and enhance efficiency' },
    { title: 'How can macros developed by Rishvi Ltd benefit my business within Linnworks?', text: 'Macros developed by Rishvi Ltd are designed to automate repetitive tasks, streamline processes, and enhance efficiency within Linnworks. With over 500 macros developed, we can help you achieve automation and efficiency gains, allowing you to focus on strategic initiatives and driving business growth.' },
    { title: "How can I get started with Rishvi Ltd's services for Linnworks customization?", text: 'Getting started is easy! Simply reach out to us for a consultation, and we’ll work with you to assess your needs and develop tailored solutions to meet your specific requirements. Our team is here to answer any questions you may have and guide you through the process from start to finish.' },
  ],
  experience: {
    kicker: 'Our Experience',
    heading: 'With over 13 years of experience in Linnworks',
    facts: [
      { value: 65, suffix: '+', label: 'Linnworks Apps Live', icon: 'solutions' },
      { value: 550, suffix: '+', label: 'Customers', icon: 'clients' },
      { value: 13, suffix: '+', label: 'Industry Experience', icon: 'projects' },
    ] satisfies Stat[],
  },
  achievements: {
    kicker: 'Achievements',
    heading: 'Our Achievements',
    items: [
      achievement('850+ Scripts Developed', 'Over 850 scripts developed, Rishvi Ltd has empowered users with custom SQL scripts to generate insightful reports, analyze data, and make informed business decisions.'),
      achievement('500 Macros Created', 'Rishvi Ltd has developed 500 macros, enabling automation and efficiency within Linnworks to streamline processes and enhance productivity for users.'),
      achievement('8+ Channel Integrations', 'Our team has successfully integrated Linnworks with 8+ different channels, allowing businesses to expand their reach and manage multiple sales channels seamlessly.'),
      achievement('3 Shipping Integrations', 'Rishvi Ltd has implemented 3 shipping integrations, enabling users to generate shipping labels, update tracking details, and streamline the entire shipping process directly from Linnworks.'),
      achievement('3 Mobile Apps Developed', 'With 3 mobile apps developed, Rishvi Ltd has provided Linnworks users with convenient access to key functionalities on-the-go, empowering them to manage their business anytime, anywhere'),
      achievement('150 Customization Apps Built', 'Rishvi Ltd has created 150 custom apps tailored to the unique needs of Linnworks users, enhancing functionality, automating processes, and optimizing workflows within the platform.'),
      achievement('10 On-Screen Automations Implemented', 'By implementing 10 on-screen automations, Rishvi Ltd has simplified user interactions within Linnworks, reducing manual effort and improving user experience.'),
      achievement('13+ Years of Experience in E-commerce Industry', 'Drawing on over 13 years of experience in the e-commerce industry, Rishvi Ltd brings extensive domain knowledge and insights to every project, ensuring innovative solutions that drive success for our clients'),
    ],
  },
}
