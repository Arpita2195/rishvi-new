import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { HowWeWork } from './components/HowWeWork'
import { Intro } from './components/Intro'
import { Services } from './components/Services'
import { WhyChoose } from './components/WhyChoose'

/** The Linnworks Developer Services sections, in page order. */
export function LinnworksDeveloperServicesPage() {
  return (
    <>
      <Banner title="Linnworks Developer Services" />
      <Intro />
      <WhyChoose />
      <HowWeWork />
      <Services />
      <Cta />
    </>
  )
}
