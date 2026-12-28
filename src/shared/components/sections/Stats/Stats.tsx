import type { CSSProperties } from 'react'
import { StatIcon } from '@/shared/components/ui/StatIcon'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { stats, type Stat } from '@/shared/config/stats'
import { cx } from '@/shared/lib/cx'
import styles from './Stats.module.css'
import { StatsMotion } from './StatsMotion'

interface StatsProps {
  items?: readonly Stat[]
  /** The name for screen readers when there is no heading. */
  label?: string
  /** A label and heading above the numbers. */
  intro?: { kicker: string; heading: string }
}

/** The band with numbers: those of the company, unless the page has its own. */
export function Stats({ items = stats, label: name = 'Company statistics', intro }: StatsProps) {
  return (
    <StatsMotion
      className={styles.section}
      {...(intro ? { 'aria-labelledby': 'stats-heading' } : { 'aria-label': name })}
    >
      {intro && (
        <div className={cx('wrap', styles.intro)}>
          <SectionIntro id="stats-heading" {...intro} centered />
        </div>
      )}
      <div className={cx('wrap', styles.grid)} style={{ '--columns': items.length } as CSSProperties}>
        {items.map(({ value, suffix, label, icon }) => (
          <div className={styles.item} key={label} data-motion="item">
            <div className={styles.icon} data-motion="icon">
              <StatIcon name={icon} />
            </div>
            <strong className={styles.value}>
              <span data-to={value} data-motion="count">
                {value}
              </span>
              {suffix}
            </strong>
            <span className={styles.label}>{label}</span>
          </div>
        ))}
      </div>
    </StatsMotion>
  )
}
