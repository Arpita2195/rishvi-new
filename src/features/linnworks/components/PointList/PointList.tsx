import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import styles from './PointList.module.css'

interface Props {
  id: string
  kicker?: string
  heading: string
  lead?: ReactNode[]
  points?: string[]
  after?: string
  drawing?: ReactNode
  tinted?: boolean
  action?: { label: string; href: string }
}

/** A ticked list beside a drawing. */
export function PointList({ id, kicker, heading, lead, points = [], after, drawing, tinted, action }: Props) {
  return (
    <RevealSection className={cx(tinted && styles.tinted)} aria-labelledby={id}>
      <div className={cx('wrap', styles.grid, !drawing && styles.alone)}>
        <div>
          <SectionIntro id={id} kicker={kicker} heading={heading} />
          {lead?.map((text, i) => (
            <p key={i} className={cx(Boolean(drawing) && 'prose', styles.text)} data-motion="reveal-left">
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
            <p className={cx(Boolean(drawing) && 'prose', styles.text)} data-motion="reveal">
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
        {drawing}
      </div>
    </RevealSection>
  )
}
