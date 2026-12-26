import { Award, Cable, ChartSpline, LifeBuoy, Store, Zap } from 'lucide-react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { whyChoose } from '../../data/content'
import styles from './WhyChoose.module.css'
import { WhyChooseMotion } from './WhyChooseMotion'

/** In the order of the reasons. */
const icons = [Cable, Zap, ChartSpline, Store, Award, LifeBuoy]

export function WhyChoose() {
  return (
    <RevealSection className={styles.section} aria-labelledby="why-choose-heading">
      <div className="wrap">
        <SectionIntro id="why-choose-heading" kicker={whyChoose.kicker} heading={whyChoose.heading} centered />
        <WhyChooseMotion className={styles.grid}>
          {whyChoose.items.map(({ title, text }, i) => {
            const Icon = icons[i]
            return (
              <article key={title} className={styles.card} data-motion="card">
                <Icon className={styles.icon} size={34} strokeWidth={1.4} aria-hidden="true" />
                <h3 className={styles.title}>{title}</h3>
                <p>{text}</p>
              </article>
            )
          })}
        </WhyChooseMotion>
      </div>
    </RevealSection>
  )
}
