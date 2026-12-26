import { InnerPage } from '@/shared/components/layout/InnerPage'
import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { Stats } from '@/shared/components/sections/Stats'
import { Founder } from './components/Founder'
import { OurWork } from './components/OurWork'
import { Partner } from './components/Partner'
import { Values } from './components/Values'
import { VisionMission } from './components/VisionMission'
import { Welcome } from './components/Welcome'
import { WhyUs } from './components/WhyUs'

/** The About Us sections, in page order. */
export function AboutPage() {
  return (
    <InnerPage>
      <Banner title="About Us" />
      <Welcome />
      <Stats />
      <Founder />
      <VisionMission />
      <WhyUs />
      <Partner />
      <OurWork />
      <Values />
      <Cta />
    </InnerPage>
  )
}
