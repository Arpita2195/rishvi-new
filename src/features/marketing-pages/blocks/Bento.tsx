import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import type { BentoBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import styles from './Bento.module.css'
import { Drawing } from './Drawing'
import { RichText } from './RichText'
import { Section } from './Section'

export function Bento({ kicker, heading, items, ...place }: BentoBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} centered />
      <ul className={styles.bento}>
        {items.map(({ text, drawing }) => (
          <li key={drawing} className={styles.tile} data-motion="reveal">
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
