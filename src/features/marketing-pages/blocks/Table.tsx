import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import type { TableBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { Section } from './Section'
import styles from './Table.module.css'

export function Table({ kicker, heading, items, ...place }: TableBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} centered />
      <ul className={styles.table} data-motion="reveal">
        {items.map(({ title, text }) => (
          <li key={title}>
            <h3 className={styles.title}>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
