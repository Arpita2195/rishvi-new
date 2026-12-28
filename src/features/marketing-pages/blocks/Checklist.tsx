import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import type { ChecklistBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import styles from './Checklist.module.css'
import { Drawing } from './Drawing'
import { Section } from './Section'
import { Ticks } from './Ticks'

export function Checklist({ kicker, heading, items, drawing, ...place }: ChecklistBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} centered />
      <div className={styles.panel}>
        <Drawing name={drawing} className={styles.drawing} />
        <Ticks className={styles.list} items={items} />
      </div>
    </Section>
  )
}
