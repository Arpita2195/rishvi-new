import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const linnacademy2025: MarketingPage = {
  path: routes.linnacademy2025,
  seoTitle: 'Rishvi Ltd at Linnacademy 2025',
  description:
    'Join Rishvi Ltd at Linnacademy 2025 to discover innovative e-commerce automation solutions and Linnworks integrations.',
  title: 'Linnacademy 2025',
  blocks: [
    {
      type: 'split',
      kicker: 'Rishvi Ltd at Linnacademy',
      heading: 'Join Us at Linnacademy 2025!',
      paragraphs: [
        'We are thrilled to announce that Rishvi Ltd will be exhibiting at [Linnacademy 2025](https://www.linnworks.com/linnacademy), the premier event for Linnworks users and e-commerce professionals. As an official Linnworks Certified Partner, we’ll be showcasing our cutting-edge solutions for inventory management, order processing, and custom integrations with Linnworks.',
      ],
      button: { label: 'Contact Us', href: routes.contactUs },
      drawing: { src: '/linnacademy/sponsor.webp', alt: 'Linnacademy', width: 1280, height: 720 },
      wideDrawing: true,
    },
    {
      type: 'mosaic',
      kicker: 'Why Us',
      heading: 'Why Visit Our Booth?',
      items: [
        {
          title: 'Exclusive Insights',
          text: 'Gain valuable knowledge on how automation and e-commerce integrations can streamline your operations. Learn about the latest best practices to enhance efficiency and drive growth.',
          drawing: 'analytics',
        },
        {
          title: 'Live Demos',
          text: 'See our cutting-edge Linnworks integrations in action. We’ll show you how our solutions can be tailored to fit your specific business needs and improve your workflow.',
          drawing: 'codeToApp',
        },
        {
          title: 'Expert Advice',
          text: 'Our team of experts will be on hand to provide personalized guidance on optimizing your e-commerce processes. Discover ways to enhance your operational efficiency and accelerate growth.',
          drawing: 'team',
        },
        {
          title: 'Special Offers',
          text: 'Take advantage of exclusive offers available only to event attendees. Enjoy discounts and promotions on our solutions and services when you visit our booth.',
          drawing: 'trial',
        },
      ],
    },
    {
      type: 'band',
      kicker: 'Join Us',
      heading: 'We Look Forward to Connecting with You!',
      text: 'Don’t miss this opportunity to transform your e-commerce experience. Visit our booth at Linnacademy to learn how Rishvi Ltd’s solutions can help you achieve operational excellence and drive business growth. Our team is eager to discuss how we can tailor our services to meet your unique challenges and help you stay ahead in the competitive e-commerce landscape. Join us and explore how our innovative solutions can empower your business for long-term success!',
      button: { label: 'Linnworks Technical Support', href: routes.linnworksTechnicalSupport },
    },
  ],
}
