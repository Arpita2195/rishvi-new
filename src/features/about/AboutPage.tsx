import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { Partner } from '@/shared/components/sections/Partner'
import { Stats } from '@/shared/components/sections/Stats'
import { Founder } from './components/Founder'
import { OurWork } from './components/OurWork'
import { Values } from './components/Values'
import { VisionMission } from './components/VisionMission'
import { Welcome } from './components/Welcome'
import { WhyUs } from './components/WhyUs'

/** The About Us sections, in page order. */
export function AboutPage() {
  return (
    <>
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
    </>
  )
}
