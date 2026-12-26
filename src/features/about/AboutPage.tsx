import { Cta } from '@/shared/components/sections/Cta'
import { Banner } from './components/Banner'
import { Founder } from './components/Founder'
import { OurWork } from './components/OurWork'
import { Partner } from './components/Partner'
import { Stats } from './components/Stats'
import { Values } from './components/Values'
import { VisionMission } from './components/VisionMission'
import { Welcome } from './components/Welcome'
import { WhyUs } from './components/WhyUs'

/** The About Us sections, in page order. */
export function AboutPage() {
  return (
    <>
      <Banner />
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
