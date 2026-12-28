import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import type { PicturesBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { Drawing } from './Drawing'
import styles from './Pictures.module.css'
import { RichText } from './RichText'
import { Section } from './Section'

export function Pictures({ kicker, heading, items, ...place }: PicturesBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} centered />
      <ul className={styles.grid}>
        {items.map(({ text, drawing }, i) => (
          <li key={drawing} className={styles.card} data-motion="reveal">
            <span className={styles.number}>{i + 1}</span>
            <Drawing name={drawing} className={styles.scene} />
            <p>
              <RichText>{text}</RichText>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
