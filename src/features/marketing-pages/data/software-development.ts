import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const softwareDevelopment: MarketingPage = {
  path: routes.softwareDevelopment,
  seoTitle: 'Custom Software and Web App Development | Rishvi',
  description:
    'Web applications, mobile apps and business software planned, designed, built and maintained by Rishvi.',
  title: 'Software Development',
  ctaHeading: 'Tell Us What Your Software Should Do',
  blocks: [
    {
      type: 'split',
      kicker: 'Services',
      heading: 'Software Built Around the Way You Work',
      paragraphs: [
        'We build software for businesses that do not find what they need in a ready-made program: **web applications, mobile apps, websites and business software**.',
        'It makes sense when your team works around a program instead of with it, for example by keeping extra spreadsheets or entering the same data twice. We look at the task first. Sometimes a small tool or a connection between two systems is enough. If not, we design, build and test your own software, release it and maintain it.',
      ],
      drawing: 'codeToApp',
    },
    {
      type: 'split',
      flip: true,
      kicker: 'App Services',
      heading: 'Web Application Development',
      paragraphs: [
        'A web application **runs in the browser**, on a computer, a tablet or a phone. Your team and your customers need no installation, only an internet connection, and everyone always has the latest version.',
        'Large web applications need careful planning, because users expect them to be fast, clear and secure.',
        'We build them in steps. You see working parts early and can still change your mind.',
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
      kicker: 'How We Can Help',
      heading: 'Everything Your Project Needs',
      lead: 'You can hand us the whole project or only the parts your own team does not cover.',
      items: [
        {
          title: 'Content strategy',
          text: 'We plan which texts and pictures your users need, and where.',
          drawing: 'content',
        },
        {
          title: 'Prototyping',
          text: 'You click through a first version before we start to build.',
          drawing: 'prototype',
        },
        {
          title: 'Graphic Design',
          text: 'We design screens, icons and pictures that match your brand.',
          drawing: 'graphics',
        },
        {
          title: 'Development',
          text: 'We write and test software that can grow with your business.',
          drawing: 'coding',
        },
        {
          title: 'Hosting',
          text: 'We set up a fast and secure place for your application to run.',
          drawing: 'hosting',
        },
        {
          title: 'Site Maintenance',
          text: 'We keep the software up to date and fix errors.',
          drawing: 'maintenance',
        },
      ],
    },
    {
      type: 'split',
      kicker: 'Services',
      heading: 'From First Idea to Maintenance',
      paragraphs: [
        'We plan the whole process with you, so the project **reaches its goal, keeps to the budget and can be extended later**. Most clients who build their first version with us also choose us for maintenance and further development.',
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
      heading: 'Design That Is Easy to Use',
      paragraphs: [
        'Good software is **easy to understand without a manual**. We plan each screen around the task of the person who uses it, and we make sure it also looks good.',
        'We have designed for companies in finance, food, lifestyle and sport. Every industry has its own habits, so we start by listening to the people who will work with the software.',
      ],
      drawing: 'uxStudio',
    },
    {
      type: 'mosaic',
      kicker: 'How We Work',
      heading: 'What You Can Expect From Us',
      items: [
        {
          title: 'You Are Part of the Project',
          text: 'We ask what you need, explain what is possible and show you the result of each step. The best software is made when the people who will use it take part from the start.',
          drawing: 'clientTalk',
        },
        {
          title: 'We Improve Existing Software',
          text: 'We also redesign websites and applications that are already running. We look for the places where users get stuck, remove errors and make the next step clear.',
          drawing: 'uxCheck',
        },
        {
          title: 'We Test on Every Device',
          text: 'We design and test on laptops, phones and tablets, so the application looks right and works on each of them.',
          drawing: 'designTool',
        },
        {
          title: 'Your Goal Comes First',
          text: 'We do not design for the sake of design. Every screen should help you reach a goal, such as fewer phone calls, faster orders or fewer mistakes.',
          drawing: 'goals',
        },
      ],
    },
    {
      type: 'mosaic',
      kicker: 'We Help',
      heading: 'Website Design and Redesign',
      items: [
        {
          title: 'Website Design',
          text: 'We design new websites and online shops that explain clearly what you offer.',
          drawing: {
            src: '/services/website-uk-e-invoicing.webp',
            alt: 'The Rishvi website about UK e-invoicing on a computer, a laptop, a tablet and a phone.',
            width: 1434,
            height: 657,
          },
        },
        {
          title: 'Website Redesign',
          text: 'We give an older website a new design and keep the content that works.',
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
