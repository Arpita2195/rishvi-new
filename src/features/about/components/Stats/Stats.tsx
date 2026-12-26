import { StatIcon } from '@/shared/components/ui/StatIcon'
import { stats } from '@/shared/config/stats'
import { cx } from '@/shared/lib/cx'
import { RevealSection } from '../RevealSection'
import styles from './Stats.module.css'

export function Stats() {
  return (
    <RevealSection className={styles.section} aria-label="Company statistics">
      <div className={cx('wrap', styles.grid)}>
        {stats.map(({ value, suffix, label, icon }, i) => (
          <div className={styles.card} key={label} data-motion="reveal" data-delay={i * 0.08}>
            <span className={styles.icon}>
              <StatIcon name={icon} />
            </span>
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
    </RevealSection>
  )
}
