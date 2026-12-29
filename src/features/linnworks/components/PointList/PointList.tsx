import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import type { Picture } from '../../linnworks.types'
import { Drift } from '@/shared/components/ui/Drift'
import styles from './PointList.module.css'

interface Props {
  id: string
  kicker?: string
  heading: string
  lead?: ReactNode[]
  points?: string[]
  after?: string
  images?: Picture[]
  tinted?: boolean
  action?: { label: string; href: string }
}

/** A ticked list beside one or two pictures. */
export function PointList({ id, kicker, heading, lead, points = [], after, images = [], tinted, action }: Props) {
  return (
    <RevealSection className={cx(tinted && styles.tinted)} aria-labelledby={id}>
      <div className={cx('wrap', styles.grid, images.length === 0 && styles.alone)}>
        <div>
          <SectionIntro id={id} kicker={kicker} heading={heading} />
          {lead?.map((text, i) => (
            <p key={i} className={cx('prose', styles.text)} data-motion="reveal-left">
              {text}
            </p>
          ))}
          {points.length > 0 && (
          <ul className={styles.list}>
            {points.map((point, i) => (
              <li key={point} data-motion="reveal-left" data-delay={Math.min(i * 0.05, 0.3)}>
                <Check size={18} strokeWidth={2.6} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          )}
          {after && (
            <p className={cx('prose', styles.text)} data-motion="reveal">
              {after}
            </p>
          )}
          {action && (
            <div data-motion="pop">
              <Button href={action.href} {...externalLinkProps(action.href)}>
                {action.label}
              </Button>
            </div>
          )}
        </div>
        {images.length > 0 && (
          <div className={styles.photos}>
            {images.map(({ alt, ...image }, i) => (
              <Drift key={image.src} distance={i ? -18 : 18}>
                <img {...image} alt={alt} loading="lazy" data-motion="reveal-right" data-delay={i * 0.1} />
              </Drift>
            ))}
          </div>
        )}
      </div>
    </RevealSection>
  )
}
