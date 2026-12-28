import { Check, X } from 'lucide-react'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { keepWhole } from '@/shared/lib/keepWhole'
import type { CompareBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import styles from './Compare.module.css'
import { Section } from './Section'

export function Compare({ kicker, heading, before, after, rows, ...place }: CompareBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} centered />
      <table className={styles.table} aria-labelledby={place.id} data-motion="reveal">
        <thead>
          <tr>
            <th scope="col">{before}</th>
            <th scope="col">{after}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([old, now]) => (
            <tr key={old}>
              <td>
                <span className={styles.cell}>
                  <X className={styles.cross} size={18} strokeWidth={2.8} aria-hidden="true" />
                  <span>{keepWhole(old)}</span>
                </span>
              </td>
              <td>
                <span className={styles.cell}>
                  <Check className={styles.check} size={18} strokeWidth={3} aria-hidden="true" />
                  <span>{keepWhole(now)}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  )
}
