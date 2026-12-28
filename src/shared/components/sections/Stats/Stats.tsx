import { StatIcon } from '@/shared/components/ui/StatIcon'
import { stats, type Stat } from '@/shared/config/stats'
import { cx } from '@/shared/lib/cx'
import styles from './Stats.module.css'
import { StatsMotion } from './StatsMotion'

/** The band with the company numbers, on the homepage and the About Us page. */
export function Stats({ items = stats, label: name = 'Company statistics' }: { items?: Stat[]; label?: string }) {
  return (
    <StatsMotion className={styles.section} aria-label={name}>
      <div className={cx('wrap', styles.grid, items.length === 3 && styles.three)}>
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
