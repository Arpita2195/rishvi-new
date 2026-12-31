import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import type { Topic } from '../../linnworks.types'
import { FeatureCardsMotion } from '../FeatureCards/FeatureCardsMotion'
import { GlowList, glowStyles } from '@/shared/components/ui/GlowList'
import { Stepper } from '../Stepper'
import { Blocks } from './Blocks'
import styles from './Topics.module.css'

interface Props {
  id: string
  kicker: string
  heading: string
  lead?: string
  topics: Topic[]
  tinted?: boolean
}

/** The chapters of a longer guide: one at a time, or as cards when there are only one or two. */
export function Topics({ id, kicker, heading, lead, topics, tinted }: Props) {
  return (
    <RevealSection className={cx(tinted && styles.tinted)} aria-labelledby={id}>
      <div className="wrap">
        <SectionIntro id={id} kicker={kicker} heading={heading} lead={lead} centered />
        {topics.length > 2 ? (
          <Stepper items={topics.map(({ title, blocks }) => ({ title, content: <Blocks blocks={blocks} label={title} /> }))} />
        ) : (
          <FeatureCardsMotion>
            <GlowList className={styles.topics}>
              {topics.map(({ title, blocks }, i) => (
                <li key={title} data-motion="reveal">
                  <div className={cx(styles.card, glowStyles.card)} data-motion="card">
                    <span className={glowStyles.glow} data-motion="glow" aria-hidden="true" />
                    {topics.length > 1 && (
                      <span className={styles.marker} data-motion="marker" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    )}
                    <div className={styles.body}>
                      <h3 data-motion="point">{title}</h3>
                      <Blocks blocks={blocks} label={title} />
                    </div>
                  </div>
                </li>
              ))}
            </GlowList>
          </FeatureCardsMotion>
        )}
      </div>
    </RevealSection>
  )
}
