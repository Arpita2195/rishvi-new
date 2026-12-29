import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import type { ReactNode } from 'react'
import type { Feature } from '../../linnworks.types'
import { GlowList, glowStyles } from '@/shared/components/ui/GlowList'
import { CardIcon } from '../CardIcon'
import styles from './FeatureCards.module.css'
import { FeatureCardsMotion } from './FeatureCardsMotion'

interface Props {
  id: string
  kicker?: string
  heading: string
  lead?: string
  items: Feature[]
  /** A drawing beside the cards. */
  drawing?: ReactNode
  /** A wide drawing over the cards, for cards with long texts. */
  wideDrawing?: ReactNode
  tinted?: boolean
  /** Shows the card's icon in place of its number. */
  icons?: boolean
  /** A button under the cards. */
  action?: { label: string; href: string }
}

/** A section of numbered cards, each with a sentence or a short list. */
export function FeatureCards({ id, kicker, heading, lead, items, drawing, wideDrawing, tinted, icons, action }: Props) {
  return (
    <RevealSection className={cx(tinted && styles.tinted)} aria-labelledby={id}>
      <div className="wrap">
        <SectionIntro id={id} kicker={kicker} heading={heading} lead={lead} centered />
        {wideDrawing && <div className={styles.wide}>{wideDrawing}</div>}
        <div className={cx(drawing ? styles.beside : undefined)}>
          {drawing}
          <FeatureCardsMotion>
            <GlowList className={cx(styles.grid, items.length === 4 && !drawing && styles.pair)}>
              {items.map(({ title, points, lead: before, after }, i) => (
                <li
                  key={title}
                  className={styles.item}
                  data-motion="reveal"
                  data-delay={(i % (items.length === 4 ? 2 : 3)) * 0.06}
                >
                  <div className={cx(styles.card, glowStyles.card)} data-motion="card">
                    <span className={glowStyles.glow} data-motion="glow" aria-hidden="true" />
                    <span className={styles.marker} data-motion="marker">
                      {icons ? (
                        <CardIcon title={title} />
                      ) : (
                        <span className={styles.number} aria-hidden="true">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      )}
                    </span>
                    <h3 data-motion="point">{title}</h3>
                    {before && (
                      <p className={styles.before} data-motion="point">
                        {before}
                      </p>
                    )}
                    {points.length === 0 ? null : points.length > 1 ? (
                      <ul className={styles.points}>
                        {points.map(point => (
                          <li key={point} data-motion="point">
                            {point}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p data-motion="point">{points[0]}</p>
                    )}
                    {after && (
                      <p className={styles.after} data-motion="point">
                        {after}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </GlowList>
          </FeatureCardsMotion>
        </div>
        {action && (
          <div className={styles.action} data-motion="pop">
            <Button href={action.href} {...externalLinkProps(action.href)}>
              {action.label}
            </Button>
          </div>
        )}
      </div>
    </RevealSection>
  )
}
