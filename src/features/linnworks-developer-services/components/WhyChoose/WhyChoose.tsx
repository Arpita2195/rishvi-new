import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { whyChoose } from '../../data/content'
import { WhyMosaic } from '../WhyMosaic'
import styles from './WhyChoose.module.css'

export function WhyChoose() {
  return (
    <RevealSection className={styles.section} aria-labelledby="why-choose-heading">
      <div className="wrap">
        <SectionIntro id="why-choose-heading" kicker={whyChoose.kicker} heading={whyChoose.heading} centered />
        <WhyMosaic reasons={whyChoose.items} />
      </div>
    </RevealSection>
  )
}
