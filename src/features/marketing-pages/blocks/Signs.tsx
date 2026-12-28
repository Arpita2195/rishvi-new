import { X } from 'lucide-react'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { keepWhole } from '@/shared/lib/keepWhole'
import { JammedScene } from '../drawings/JammedScene'
import type { SignsBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { PointsMotion } from './PointsMotion'
import { Section } from './Section'
import styles from './Signs.module.css'

export function Signs({ kicker, heading, lead, question, items, result, ...place }: SignsBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} lead={lead} centered />
      <PointsMotion className={styles.panel}>
        <div className={styles.scene} data-motion="scene" aria-hidden="true">
          <JammedScene />
        </div>
        <div>
          <p className={styles.question}>{keepWhole(question)}</p>
          <ul className={styles.signs}>
            {items.map((item, i) => (
              <li key={item} data-motion="point" data-point={i}>
                <span className={styles.mark} aria-hidden="true">
                  <X size={15} strokeWidth={3} />
                </span>
                <span>{keepWhole(item)}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className={styles.result}>{keepWhole(result)}</p>
      </PointsMotion>
    </Section>
  )
}
