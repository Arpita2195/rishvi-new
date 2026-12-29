import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

/** The live page opens two sections with these words. */
const help = {
  kicker: 'How We Can Help',
  heading: 'We help throughout the whole process',
  lead: 'Offering tailored solutions to meet your unique needs with our featured services.',
}

export const softwareDevelopment: MarketingPage = {
  path: routes.softwareDevelopment,
  seoTitle: 'Custom Software Development | Rishvi Ltd',
  description:
    'Rishvi Ltd offers expert software development services, providing custom solutions tailored to your business needs.',
  title: 'Software Development',
  blocks: [
    {
      type: 'split',
      kicker: 'Services',
      heading: 'Software Development',
      paragraphs: [
        'Software development service for businesses with an experience team of creating bespoke solutions, We can develop **mobile apps, website, custom software as per your business requirements**.',
        'People both inside and outside IT often asks what software development is? It is a process to create computer software using one or more specific programming languages that provides functionality to address particular business or personal objectives. The development of software is usually a planned initiative with a number of steps and stages that result in the creation of operational software. Hence a good definition is: “a process with a set of activities that create computer software products, including their design, development, testing, and deployment.” Software itself is a set of instructions or programs that tell a computer what to do. It is independent of hardware and makes computers programmable.',
      ],
      drawing: 'codeToApp',
    },
    {
      type: 'split',
      flip: true,
      kicker: 'App Services',
      heading: 'Web Application Development',
      paragraphs: [
        'E-commerce happens anywhere people have a data connection, on a variety of devices, PCs, laptops, tablets, phones, even smart watches! Web apps are designed to **work across browsers**, so they should work to some extent on most of those platforms. By using web applications, the main thing you require from your clients and users is an internet connection.',
        'The process of creating a large website is complex and time consuming. Web technologies are becoming more complex and website users are increasingly demanding.',
        'It is difficult to provide good software that will work well for years to come without a trusted partner with years of experience.',
      ],
      drawing: {
        src: '/services/website-hyperstock.webp',
        alt: 'The HyperStock website on a computer, a laptop, a tablet and a phone.',
        width: 1434,
        height: 859,
      },
    },
    {
      type: 'services',
      ...help,
      items: [
        {
          title: 'Content strategy',
          text: 'Craft compelling content strategies that engage your audience and drive results.',
          drawing: 'content',
        },
        {
          title: 'Prototyping',
          text: 'Visualize and refine your ideas with rapid and effective prototyping.',
          drawing: 'prototype',
        },
        {
          title: 'Graphic Design',
          text: "Create stunning visuals that captivate and communicate your brand's message.",
          drawing: 'graphics',
        },
        {
          title: 'Development',
          text: 'Build robust, scalable solutions with our expert development services.',
          drawing: 'coding',
        },
        {
          title: 'Hosting',
          text: 'Reliable hosting services to ensure your website is fast and secure.',
          drawing: 'hosting',
        },
        {
          title: 'Site Maintenance',
          text: 'Keep your website running smoothly with regular, expert site maintenance.',
          drawing: 'maintenance',
        },
      ],
    },
    {
      type: 'split',
      kicker: 'Services',
      heading: 'Let’s create an application that fits your needs',
      paragraphs: [
        'In line with our guidelines, we plan the entire process together to **achieve business goals, maintain budgets and provide a system that is open to further development**. The majority of customers who have created the first version of their application choose us for further maintenance and development. We help our clients succeed even in very unique and unique designs and applications.',
      ],
      points: [
        'Concept and planning phase',
        'Designing and prototyping the application',
        'Selection of technology and team',
        'Creation and implementation',
        'Maintaining and monitoring',
      ],
      drawing: 'phases',
    },
    {
      type: 'split',
      flip: true,
      kicker: 'Services',
      heading: 'Design/UX',
      paragraphs: [
        'User experience is an integral part of the products we make. We make it **intuitive for people who use our software** to do it. The visual aspect of the project is also important. We make every effort to ensure that our application works attractively to users, not only from a technical standpoint, but also from a stylish appearance.',
        'We have a high level of knowledge of many of the projects we have completed. We have the knowledge and skills needed to create designs for companies in a variety of industries and sectors. Whether in the financial, food, lifestyle or sports industries, we always provide the right design. For us, each new project is a challenge and an opportunity to explore new creativity.',
      ],
      drawing: 'uxStudio',
    },
    {
      type: 'mosaic',
      ...help,
      items: [
        {
          title: 'Communication with clients',
          text: 'We believe that communication with customers is the most important thing. We accurately define customer expectations and provide optimal solutions. We discuss, advise and help based on our experience. We are convinced that the best products are created through direct participation of clients in all phases of the project.',
          drawing: 'clientTalk',
        },
        {
          title: 'UX is the key element of good applications',
          text: 'The redesign of an existing website is one of the services we provide. Our experts can improve your existing website in terms of user interface design and user experience. Our experience allows us to identify issues and bugs on our website and improve their ability to function as expected to achieve the best results.',
          drawing: 'uxCheck',
        },
        {
          title: 'Designing Tool',
          text: 'We design, prototype and test using the best software available. We make sure the design process goes smoothly and efficiently. We take this especially seriously because we need our projects to look great and work on different devices, be it a laptop, smart phone or tablet.',
          drawing: 'designTool',
        },
        {
          title: 'Achieving Business Goals',
          text: 'When developing a project, we do not forget the goals set by our clients themselves. We make every effort to ensure that our designs are considered the right tools for the main task of our products. We don’t design just for design. We design for the people who receive the products we make.',
          drawing: 'goals',
        },
      ],
    },
    {
      type: 'mosaic',
      kicker: 'We Help',
      heading: 'We Work For',
      items: [
        {
          title: 'Website Design',
          text: 'Craft compelling content strategies that engage your audience and drive results.',
          drawing: {
            src: '/services/website-uk-e-invoicing.webp',
            alt: 'The Rishvi website about UK e-invoicing on a computer, a laptop, a tablet and a phone.',
            width: 1434,
            height: 657,
          },
        },
        {
          title: 'Websites Redesign',
          text: 'Visualize and refine your ideas with rapid and effective prototyping.',
          drawing: {
            src: '/services/website-it-managed-service.webp',
            alt: 'The IT Managed Service website on a computer, a laptop, a tablet and a phone.',
            width: 1434,
            height: 659,
          },
        },
      ],
    },
  ],
}
