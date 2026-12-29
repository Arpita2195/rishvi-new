import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import type { DuoBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { Drawing } from './Drawing'
import styles from './Duo.module.css'
import { Paragraphs } from './Paragraphs'
import { Section } from './Section'

export function Duo({ kicker, heading, items, ...place }: DuoBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} centered />
      <div className={styles.duo}>
        {items.map(({ text, drawing }) => (
          <div key={drawing} className={styles.half}>
            <Drawing name={drawing} className={styles.scene} atOnce={place.first} />
            <Paragraphs texts={[text]} className={styles.copy} />
          </div>
        ))}
      </div>
    </Section>
  )
}
