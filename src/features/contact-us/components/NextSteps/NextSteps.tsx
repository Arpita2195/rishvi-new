import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { nextSteps } from '../../data/content'
import styles from './NextSteps.module.css'

export function NextSteps() {
  return (
    <RevealSection className={styles.section} aria-labelledby="next-steps-heading">
      <div className="wrap">
        <div className={styles.top}>
          <SectionIntro id="next-steps-heading" kicker={nextSteps.kicker} heading={nextSteps.heading} />
          <p className={styles.lead} data-motion="reveal" data-delay="0.06">
            {nextSteps.lead}
          </p>
        </div>

        <ol className={styles.grid}>
          {nextSteps.steps.map(({ number, title, text }, i) => (
            <li key={number} className={styles.card} data-motion="reveal" data-delay={i * 0.08}>
              <span className={styles.number} aria-hidden="true">
                {number}
              </span>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.text}>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </RevealSection>
  )
}
