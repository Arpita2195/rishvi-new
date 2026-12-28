import type { ReactNode } from 'react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import type { Placement } from '../PageRenderer'
import styles from './Section.module.css'

/** The frame of every block: white or tinted, named by its heading. */
export function Section({ id, tint, children }: Placement & { children: ReactNode }) {
  return (
    <RevealSection className={tint ? styles.tint : undefined} aria-labelledby={id}>
      <div className="wrap">{children}</div>
    </RevealSection>
  )
}
