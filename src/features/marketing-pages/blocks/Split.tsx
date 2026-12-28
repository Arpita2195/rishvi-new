import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import type { SplitBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { Drawing } from './Drawing'
import { RichText } from './RichText'
import { Section } from './Section'
import styles from './Split.module.css'
import { Ticks } from './Ticks'

export function Split({ kicker, heading, paragraphs = [], points, drawing, flip, ...place }: SplitBlock & Placement) {
  return (
    <Section {...place}>
      <div className={cx(styles.grid, flip && styles.flip, place.first && styles.first)}>
        <div>
          <SectionIntro id={place.id} kicker={kicker} heading={heading} />
          <div className={styles.text}>
            {paragraphs.map(text => (
              <p key={text} data-motion="reveal">
                <RichText>{text}</RichText>
              </p>
            ))}
          </div>
          {points && <Ticks items={points} />}
        </div>
        <Drawing name={drawing} className={styles.drawing} atOnce={place.first} />
      </div>
    </Section>
  )
}
