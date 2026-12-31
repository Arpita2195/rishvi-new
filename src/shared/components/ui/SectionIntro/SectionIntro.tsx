import type { Ref } from 'react'
import { keepWhole } from '@/shared/lib/keepWhole'
import styles from './SectionIntro.module.css'

interface SectionIntroProps {
  id: string
  heading: string
  /** A number that opens the heading, large on its own line. */
  figure?: string
  kicker?: string
  lead?: string
  centered?: boolean
  /** For sections that start their own entrance with `introReveal`. */
  ref?: Ref<HTMLDivElement>
}

/** Label, heading and optional lead text at the top of a section. */
export function SectionIntro({ id, heading, figure, kicker, lead, centered, ref }: SectionIntroProps) {
  return (
    <div ref={ref} className={centered ? styles.centered : undefined} data-motion="intro">
      {kicker && (
        <p className="pill" data-motion="reveal">
          {kicker}
        </p>
      )}
      {/* The entrance moves whole words: without keepWhole the heading could wrap differently before it */}
      <h2 id={id} data-motion="heading">
        {figure && <><span className={styles.figure} data-motion="figure">{figure}</span>{' '}</>}
        {keepWhole(heading)}
      </h2>
      {lead && (
        <p className={styles.lead} data-motion="reveal" data-delay="0.1">
          {keepWhole(lead)}
        </p>
      )}
    </div>
  )
}
