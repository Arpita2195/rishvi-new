import { Gift, Globe, Lightbulb, Scale, TrendingUp, Users } from 'lucide-react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { reasons, whyJoin } from '../../data/content'
import styles from './WhyJoin.module.css'
import { WhyJoinMotion } from './WhyJoinMotion'

/** In the order of the reasons. */
const icons = [Lightbulb, TrendingUp, Users, Scale, Gift, Globe]

export function WhyJoin() {
  return (
    <RevealSection className={styles.section} aria-labelledby="why-join-heading">
      <div className="wrap">
        <SectionIntro id="why-join-heading" kicker={whyJoin.kicker} heading={whyJoin.heading} centered />
        <WhyJoinMotion className={styles.grid}>
          {reasons.map(({ title, text }, i) => {
            const Icon = icons[i]
            return (
              <article key={title} className={styles.card} data-motion="card">
                <span className={styles.glow} data-motion="glow" aria-hidden="true" />
                <Icon className={styles.icon} size={30} strokeWidth={1.5} aria-hidden="true" />
                <h3 className={styles.title}>{title}</h3>
                <p>{text}</p>
              </article>
            )
          })}
        </WhyJoinMotion>
      </div>
    </RevealSection>
  )
}
