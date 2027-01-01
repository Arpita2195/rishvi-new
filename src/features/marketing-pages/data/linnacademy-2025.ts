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
          text: 'We shared practical insights on how automation and e-commerce integrations streamline operations and support growth.',
          drawing: 'analytics',
        },
        {
          title: 'Live Demos',
          text: 'We ran live demos of our Linnworks integrations, showing how each solution can be tailored to fit specific business workflows.',
          drawing: 'codeToApp',
        },
        {
          title: 'Expert Advice',
          text: 'Our team offered hands-on guidance on optimising e-commerce processes and improving day-to-day operational efficiency.',
          drawing: 'team',
        },
        {
          title: 'Partner Connections',
          text: 'We connected with online sellers, partners, and the wider Linnworks community to discuss real operational challenges and solutions.',
          drawing: 'trial',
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
