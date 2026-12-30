import { Certification } from '@/shared/components/sections/Certification'
import { Cta } from '@/shared/components/sections/Cta'
import { Testimonials } from '@/shared/components/sections/Testimonials'
import { testimonials } from '@/shared/config/testimonials'
import { AboutUs } from './components/AboutUs'
import { ClientsAndStats } from './components/ClientsAndStats'
import { Faq } from './components/Faq'
import { FeaturedServices } from './components/FeaturedServices'
import { Hero } from './components/Hero'
import { LinnworksPartner } from './components/LinnworksPartner'
import { MessageCard } from './components/MessageCard'
import { News } from './components/News'
import { Products } from './components/Products'
import { ReviewBadges } from './components/ReviewBadges'
import { Technologies } from './components/Technologies'

/** The homepage sections, in page order. The order also sets up the scroll animations correctly. */
export function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedServices />
      <LinnworksPartner />
      <AboutUs />
      <ClientsAndStats />
      <Products />
      <Faq />
      <Testimonials items={testimonials}>
        <ReviewBadges />
      </Testimonials>
      <Technologies />
      <News />
      <Certification />
      <Cta />
      <MessageCard />
    </>
  )
}
