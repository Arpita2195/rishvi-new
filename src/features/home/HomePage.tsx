import type { ReactNode } from 'react'
import { Certification } from '@/shared/components/sections/Certification'
import { Cta } from '@/shared/components/sections/Cta'
import { Testimonials } from '@/shared/components/sections/Testimonials'
import { testimonials } from '@/shared/config/testimonials'
import { AboutUs } from './components/AboutUs'
import { ClientsAndStats } from './components/ClientsAndStats'
import { ContactLabel } from './components/ContactLabel'
import { Faq } from './components/Faq'
import { FeaturedServices } from './components/FeaturedServices'
import { Hero } from './components/Hero'
import { LinnworksPartner } from './components/LinnworksPartner'
import { MeetTeam } from './components/MeetTeam'
import { MessageCard } from './components/MessageCard'
import { News } from './components/News'
import { Products } from './components/Products'
import { certificationIntro } from './data/certification'
import { ReviewBadges } from './components/ReviewBadges'
import { Technologies } from './components/Technologies'
import styles from './HomePage.module.css'

/** The homepage sections, in page order. The order also sets up the scroll animations correctly. The route passes in the contact form. */
export function HomePage({ form }: { form: ReactNode }) {
  return (
    <>
      <Hero />
      <div className={styles.sections}>
        <ClientsAndStats />
        <FeaturedServices />
        <LinnworksPartner />
        <AboutUs />
        <MeetTeam />
        <Products />
        <Faq />
        <Testimonials items={testimonials}>
          <ReviewBadges />
        </Testimonials>
        <Technologies />
        <News />
        <Certification intro={certificationIntro} />
        <ContactLabel form={form} />
        <Cta heading="Talk to a Linnworks Specialist About Your Setup" />
      </div>
      <MessageCard />
    </>
  )
}
