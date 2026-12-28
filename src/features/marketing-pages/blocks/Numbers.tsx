import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import type { NumbersBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import styles from './Numbers.module.css'
import { Section } from './Section'

export function Numbers({ kicker, heading, items, ...place }: NumbersBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} centered />
      <ul className={styles.grid}>
        {items.map((text, i) => (
          <li key={text} data-motion="reveal">
            <span className={styles.number}>{i + 1}</span>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
