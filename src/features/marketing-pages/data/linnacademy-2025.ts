import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const linnacademy2025: MarketingPage = {
  path: routes.linnacademy2025,
  seoTitle: 'Rishvi Ltd at Linnacademy 2025',
  description:
    'Rishvi Ltd exhibited at Linnacademy 2025, showcasing e-commerce automation solutions and custom Linnworks integrations.',
  title: 'Linnacademy 2025',
  blocks: [
    {
      type: 'split',
      kicker: 'Rishvi Ltd at Linnacademy',
      heading: 'Rishvi Ltd at Linnacademy 2025',
      paragraphs: [
        'Rishvi Ltd was proud to exhibit at [Linnacademy 2025](https://www.linnworks.com/linnacademy), the premier event for Linnworks users and e-commerce professionals. As a Linnworks Certified Partner, we showcased our solutions for inventory management, order processing, and custom Linnworks integrations.',
      ],
      button: { label: 'Contact Us', href: routes.contactUs },
      drawing: { src: '/linnacademy/sponsor.webp', alt: 'Linnacademy', width: 1280, height: 720 },
      wideDrawing: true,
    },
    {
      type: 'mosaic',
      kicker: 'Event Highlights',
      heading: 'Highlights From Linnacademy 2025',
      items: [
        {
          title: 'Exclusive Insights',
          text: 'Practical ideas on how automation and integrations streamline orders, stock, and growth.',
          drawing: 'analytics',
        },
        {
          title: 'Live Demos',
          text: 'Live demos showing how our Linnworks integrations adapt to real business workflows.',
          drawing: 'codeToApp',
        },
        {
          title: 'Expert Advice',
          text: 'Hands-on guidance on optimising e-commerce processes and day-to-day efficiency.',
          drawing: 'team',
        },
        {
          title: 'Partner Connections',
          text: 'Meaningful conversations with sellers and partners across the Linnworks community.',
          drawing: 'connected',
        },
      ],
    },
    {
      type: 'band',
      kicker: 'Connect With Us',
      heading: 'Missed Us at Linnacademy 2025?',
      text: 'If we didn’t get the chance to speak at Linnacademy 2025, we’d still love to connect. Reach out to discuss how our Linnworks automation, integrations, and custom solutions can help streamline your operations and support your growth.',
      button: { label: 'Explore Linnworks Services', href: routes.linnworks },
    },
  ],
}
