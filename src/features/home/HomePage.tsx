import { AboutUs } from './components/AboutUs'
import { Certification } from './components/Certification'
import { ClientsAndStats } from './components/ClientsAndStats'
import { Cta } from './components/Cta'
import { Faq } from './components/Faq'
import { FeaturedServices } from './components/FeaturedServices'
import { Hero } from './components/Hero'
import { Intro } from './components/Intro'
import { LinnworksPartner } from './components/LinnworksPartner'
import { News } from './components/News'
import { Products } from './components/Products'
import { Technologies } from './components/Technologies'
import { Testimonials } from './components/Testimonials'

/** The homepage sections, in page order. The order also sets up the scroll animations correctly. */
export function HomePage() {
  return (
    <>
      <Intro />
      <Hero />
      <FeaturedServices />
      <AboutUs />
      <ClientsAndStats />
      <Products />
      <Faq />
      <LinnworksPartner />
      <Testimonials />
      <Technologies />
      <News />
      <Certification />
      <Cta />
    </>
  )
}
