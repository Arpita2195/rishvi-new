import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { keepWhole } from '@/shared/lib/keepWhole'
import type { ClimbBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import styles from './Climb.module.css'
import { PathMotion } from './PathMotion'
import { Section } from './Section'

export function Climb({ kicker, heading, lead, steps, anchor, ...place }: ClimbBlock & Placement) {
  return (
    <Section anchor={anchor} {...place}>
      <div className={styles.panel}>
        <SectionIntro id={place.id} kicker={kicker} heading={heading} lead={lead} />
        <PathMotion>
          <ol className={styles.steps}>
            {steps.map(({ date, title, text }) => (
              <li key={title} data-motion="stop">
                <p className={styles.date}>{date}</p>
                <span className={styles.edge} aria-hidden="true" />
                <h3>{keepWhole(title)}</h3>
                <p className={styles.text}>{keepWhole(text)}</p>
              </li>
            ))}
          </ol>
        </PathMotion>
      </div>
    </Section>
  )
}
