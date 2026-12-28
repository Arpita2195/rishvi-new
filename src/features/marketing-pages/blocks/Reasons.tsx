import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import type { ReasonsBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import styles from './Reasons.module.css'
import { Section } from './Section'
import { Ticks } from './Ticks'

export function Reasons({ kicker, heading, lead, points, ...place }: ReasonsBlock & Placement) {
  return (
    <Section {...place}>
      <div className={styles.panel}>
        <SectionIntro id={place.id} kicker={kicker} heading={heading} lead={lead} />
        <Ticks className={styles.points} items={points} />
      </div>
    </Section>
  )
}
