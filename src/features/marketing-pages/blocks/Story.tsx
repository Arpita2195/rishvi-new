import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import type { StoryBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { Drawing } from './Drawing'
import { Paragraphs } from './Paragraphs'
import { Section } from './Section'
import styles from './Story.module.css'

export function Story({ kicker, heading, parts, flip, ...place }: StoryBlock & Placement) {
  const [first, second] = parts
  return (
    <Section {...place}>
      <div className={cx(styles.story, flip && styles.flip)}>
        <div className={styles.first}>
          <div>
            <SectionIntro id={place.id} kicker={kicker} heading={heading} />
            <Paragraphs texts={first.paragraphs} />
          </div>
          <Drawing name={first.drawing} className={styles.drawing} atOnce={place.first} />
        </div>
        <div className={styles.second}>
          <Drawing name={second.drawing} className={styles.drawing} />
          <Paragraphs texts={second.paragraphs} />
        </div>
      </div>
    </Section>
  )
}
