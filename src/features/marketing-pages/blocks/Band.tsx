import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import type { BandBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { ActionButton } from './ActionButton'
import styles from './Band.module.css'
import { Section } from './Section'

export function Band({ kicker, heading, text, button, ...place }: BandBlock & Placement) {
  return (
    <Section {...place}>
      <div className={styles.band}>
        <SectionIntro id={place.id} kicker={kicker} heading={heading} lead={text} />
        <ActionButton {...button} />
      </div>
    </Section>
  )
}
