import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import type { ReadingBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { Drawing } from './Drawing'
import styles from './Reading.module.css'
import { Section } from './Section'

export function Reading({ kicker, heading, paragraphs, drawing, ...place }: ReadingBlock & Placement) {
  return (
    <Section {...place}>
      <div className={styles.grid}>
        <div className={styles.side}>
          <SectionIntro id={place.id} kicker={kicker} heading={heading} />
          <Drawing name={drawing} className={styles.drawing} />
        </div>
        <div className={styles.text}>
          {paragraphs.map(text => (
            <p key={text} data-motion="reveal">
              {text}
            </p>
          ))}
        </div>
      </div>
    </Section>
  )
}
