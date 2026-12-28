import { Building2, Flag, Landmark, Store } from 'lucide-react'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { keepWhole } from '@/shared/lib/keepWhole'
import type { RoadBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { ActionButton } from './ActionButton'
import { PathMotion } from './PathMotion'
import styles from './Road.module.css'
import { Section } from './Section'

const marks = { start: Flag, large: Building2, small: Store, government: Landmark }

export function Road({ kicker, heading, lead, stops, quote, button, ...place }: RoadBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} lead={lead} centered />
      <PathMotion className={styles.road}>
        <span className={styles.track} aria-hidden="true">
          <span className={styles.line} data-motion="line" />
        </span>
        <ol className={styles.stops}>
          {stops.map(({ title, mark, facts, text }) => {
            const Icon = marks[mark]
            return (
              <li key={title} data-motion="stop">
                <span className={styles.mark} aria-hidden="true">
                  <Icon size={24} strokeWidth={2} />
                </span>
                <div className={styles.card}>
                  <h3>{keepWhole(title)}</h3>
                  <dl>
                    {/* The last one is the date that counts */}
                    {facts.map(([label, value]) => (
                      <div key={label}>
                        <dt>{keepWhole(label)}</dt>{' '}
                        <dd>{keepWhole(value)}</dd>
                      </div>
                    ))}
                  </dl>
                  {text && <p>{text}</p>}
                </div>
              </li>
            )
          })}
        </ol>
      </PathMotion>
      <div className={styles.end}>
        <p>{quote}</p>
        <ActionButton {...button} />
      </div>
    </Section>
  )
}
