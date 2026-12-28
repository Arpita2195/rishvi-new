import type { Ref } from 'react'
import styles from './SectionIntro.module.css'

interface SectionIntroProps {
  id: string
  heading: string
  kicker?: string
  lead?: string
  centered?: boolean
  /** For sections that start their own entrance with `introReveal`. */
  ref?: Ref<HTMLDivElement>
}

/** Label, heading and optional lead text at the top of a section. */
export function SectionIntro({ id, heading, kicker, lead, centered, ref }: SectionIntroProps) {
  return (
    <div ref={ref} className={centered ? styles.centered : undefined} data-motion="intro">
      {kicker && (
        <p className="pill" data-motion="reveal">
          {kicker}
        </p>
      )}
      <h2 id={id} data-motion="heading">
        {heading}
      </h2>
      {lead && (
        <p className={styles.lead} data-motion="reveal" data-delay="0.1">
          {lead}
        </p>
      )}
    </div>
  )
}
