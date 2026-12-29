import { testimonials } from '@/shared/config/testimonials'

/** Five of the reviews, with the one of Nick Harmston in full, as the live service pages show them. */
export const serviceReviews = testimonials.slice(0, 5).map(review =>
  review.author === 'Nick Harmston'
    ? {
        ...review,
        quote:
          'Vinod and his team are absolute geniuses when it comes to assisting me with Linnworks and other computer based tasks. From original brief to implementation and the after care service, Vinod ensures things are working smoothly. He has already saved us a lot of time by making sure our Linnworks rules do the hard work for us.',
      }
    : review,
)
