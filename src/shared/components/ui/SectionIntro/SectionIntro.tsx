import { cx } from '@/shared/lib/cx'
import styles from './SectionIntro.module.css'

interface SectionIntroProps {
  id: string
  heading: string
  kicker?: string
  lead?: string
  centered?: boolean
}

/** Label, heading and optional lead text at the top of a section. */
export function SectionIntro({ id, heading, kicker, lead, centered }: SectionIntroProps) {
  return (
    <div className={cx(styles.intro, centered && styles.centered)}>
      {kicker && (
        <p className={styles.kicker} data-motion="reveal">
          {kicker}
        </p>
      )}
      <h2 id={id} className={styles.heading} data-motion="heading">
        {heading}
      </h2>
      {lead && (
        <p className={styles.lead} data-motion="reveal" data-delay="0.2">
          {lead}
        </p>
      )}
    </div>
  )
}
