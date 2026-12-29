import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import type { MosaicBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { Drawing } from './Drawing'
import styles from './Mosaic.module.css'
import { Section } from './Section'

export function Mosaic({ kicker, heading, lead, items, ...place }: MosaicBlock & Placement) {
  return (
    <Section {...place} id={heading ? place.id : 'page-heading'}>
      {heading && <SectionIntro id={place.id} kicker={kicker} heading={heading} lead={lead} centered />}
      <ul className={cx(styles.mosaic, items.length === 6 && styles.six, items.length <= 4 && styles.pairs)}>
        {items.map(({ title, text, drawing }) => (
          <li key={title} className={styles.tile} data-motion="reveal">
            <Drawing name={drawing} className={styles.scene} still />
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
