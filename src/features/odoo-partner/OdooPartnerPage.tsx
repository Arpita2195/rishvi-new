import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { RelatedPages } from '@/shared/components/sections/RelatedPages'
import { routes } from '@/shared/config/routes'
import { Stats } from '@/shared/components/sections/Stats'
import { Apps } from './components/Apps'
import { Faq } from './components/Faq'
import { Intro } from './components/Intro'
import { Move } from './components/Move'
import { News } from './components/News'
import { Partner } from './components/Partner'
import { Rollout } from './components/Rollout'
import { Services } from './components/Services'
import { Sync } from './components/Sync'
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
      <Sync />
      <Apps />
      <Move />
      <Rollout />
      <Faq />
      <Stats intro={experience} items={numbers} />
      <WhyChoose />
      <News />
      <RelatedPages of={routes.odooPartner} />
      <Cta heading="Talk to Our Odoo Team" />
    </>
  )
}
