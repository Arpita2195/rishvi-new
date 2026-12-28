import { testimonials } from '@/shared/config/testimonials'
import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

/** The live page shows five of the reviews, and the one of Nick Harmston in full. */
const reviews = testimonials.slice(0, 5).map(review =>
  review.author === 'Nick Harmston'
    ? {
        ...review,
        quote:
          'Vinod and his team are absolute geniuses when it comes to assisting me with Linnworks and other computer based tasks. From original brief to implementation and the after care service, Vinod ensures things are working smoothly. He has already saved us a lot of time by making sure our Linnworks rules do the hard work for us.',
      }
    : review,
)

export const websiteDevelopment: MarketingPage = {
  path: routes.websiteDevelopment,
  seoTitle: 'Website Development | Custom Web Solutions by Rishvi Ltd',
  description:
    'Rishvi Ltd offers comprehensive website development services, including custom design and robust functionality.',
  title: 'Website Development',
  blocks: [
    {
      type: 'split',
      kicker: 'Website Development',
      heading: 'Custom, responsive website development.',
      paragraphs: [
        'Website development involves designing and creating custom websites that align with your business objectives. We focus on crafting **visually appealing, user-friendly sites** that provide a seamless experience across all devices. Our approach includes integrating robust features and functionality to enhance performance and drive engagement. From initial design concepts to final deployment, we ensure your website is optimized for both user experience and search engine visibility.',
      ],
      drawing: 'website',
    },
    {
      type: 'platforms',
      kicker: 'Services',
      heading: 'Website Development Services',
    },
    {
      type: 'testimonials',
      items: reviews,
    },
  ],
}
