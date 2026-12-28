import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import type { ServicesBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { Drawing } from './Drawing'
import { Section } from './Section'
import styles from './Services.module.css'

export function Services({ kicker, heading, lead, items, ...place }: ServicesBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} lead={lead} centered />
      <ul className={cx(styles.grid, items.length === 6 && styles.six)}>
        {items.map(({ title, text, drawing }) => (
          <li key={title} className={styles.tile} data-motion="reveal">
            <Drawing name={drawing} className={styles.scene} />
            <div className={styles.copy}>
              <h3 className={styles.title}>{keepWhole(title)}</h3>
              <p>{keepWhole(text)}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
