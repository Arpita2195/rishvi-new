import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import type { ChecklistBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import styles from './Checklist.module.css'
import { Section } from './Section'
import { Ticks } from './Ticks'

export function Checklist({ kicker, heading, items, ...place }: ChecklistBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} centered />
      <Ticks className={styles.panel} items={items} />
    </Section>
  )
}
