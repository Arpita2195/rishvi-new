import { Cta } from '@/shared/components/sections/Cta'
import { Stats } from '@/shared/components/sections/Stats'
import { Banner } from './components/Banner'
import { Founder } from './components/Founder'
import { OurWork } from './components/OurWork'
import { Partner } from './components/Partner'
import { Values } from './components/Values'
import { VisionMission } from './components/VisionMission'
import { Welcome } from './components/Welcome'
import { WhyUs } from './components/WhyUs'
import styles from './AboutPage.module.css'

/** The About Us sections, in page order. */
export function AboutPage() {
  return (
    <div className={styles.page}>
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
    </div>
  )
}
