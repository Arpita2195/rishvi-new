import { Check, ClipboardList } from 'lucide-react'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { keepWhole } from '@/shared/lib/keepWhole'
import type { ReportBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { ActionButton } from './ActionButton'
import styles from './Report.module.css'
import { ReportMotion } from './ReportMotion'
import { Section } from './Section'

export function Report({ kicker, heading, lead, items, button, note, ...place }: ReportBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} lead={lead} centered />
      <ReportMotion className={styles.sheet}>
        <div className={styles.top} aria-hidden="true">
          <ClipboardList size={26} strokeWidth={2} />
          <span className={styles.progress}>
            {items.map(({ title }) => (
              <span key={title} data-motion="part" />
            ))}
          </span>
        </div>
        <ul className={styles.items}>
          {items.map(({ title, text }) => (
            <li key={title} data-motion="item">
              <span className={styles.box} aria-hidden="true">
                <Check size={18} strokeWidth={3.2} />
              </span>
              <div>
                <h3 className={styles.title}>{keepWhole(title)}</h3>
                <p>{keepWhole(text)}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.foot}>
          <ActionButton {...button} />
          <p>{keepWhole(note)}</p>
        </div>
      </ReportMotion>
    </Section>
  )
}
