import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { Stats } from '@/shared/components/sections/Stats'
import { Faq } from './components/Faq'
import { Intro } from './components/Intro'
import { News } from './components/News'
import { Partner } from './components/Partner'
import { Services } from './components/Services'
import { WhyChoose } from './components/WhyChoose'
import { experience, numbers } from './data/content'

/** The Odoo Partner sections, in page order. */
export function OdooPartnerPage() {
  return (
    <>
      <Banner title="Odoo Partner" heading="Rishvi, Your Trusted Odoo Partner in The UK" />
      <Intro />
      <Services />
      <Partner />
      <Faq />
      <Stats intro={experience} items={numbers} />
      <WhyChoose />
      <News />
      <Cta />
    </>
  )
}
