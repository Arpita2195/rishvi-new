import { Gift, Globe, Lightbulb, Scale, TrendingUp, Users } from 'lucide-react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { reasons, whyJoin } from '../../data/content'
import { CareerSteps } from '../CareerSteps'
import styles from './WhyJoin.module.css'

/** In the order of the reasons. */
const icons = [Lightbulb, TrendingUp, Users, Scale, Gift, Globe]
const steps = reasons.map((reason, i) => ({ ...reason, icon: icons[i] }))

export function WhyJoin() {
  return (
    <RevealSection className={styles.section} aria-labelledby="why-join-heading">
      <div className="wrap">
        <SectionIntro id="why-join-heading" kicker={whyJoin.kicker} heading={whyJoin.heading} centered />
        <CareerSteps steps={steps} />
      </div>
    </RevealSection>
  )
}
