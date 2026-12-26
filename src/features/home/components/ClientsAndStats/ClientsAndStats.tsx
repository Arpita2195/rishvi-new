import type { CSSProperties } from 'react'
import { StatIcon } from '@/shared/components/ui/StatIcon'
import { stats } from '@/shared/config/stats'
import { cx } from '@/shared/lib/cx'
import { clients } from '../../data/clients'
import styles from './ClientsAndStats.module.css'
import { ClientsAndStatsMotion } from './ClientsAndStatsMotion'

/** Gives every logo the same visual area, limited to the size of its slot. */
function logoStyle(aspectRatio?: number): CSSProperties | undefined {
  if (!aspectRatio) return undefined
  const width = Math.min(100, (Math.sqrt(0.6 * aspectRatio) * 100) / Math.sqrt(2.6))
  return {
    width: `${width.toFixed(1)}%`,
    maxHeight: `${Math.min(100, (width * 2.6) / aspectRatio).toFixed(1)}%`,
  }
}

function LogoList({ alt }: { alt: string }) {
  return clients.map(({ src, aspectRatio }) => (
    <div className={styles.clientsLogoSlot} key={src}>
      <img src={src} style={logoStyle(aspectRatio)} alt={alt} loading="eager" decoding="async" />
    </div>
  ))
}

export function ClientsAndStats() {
  return (
    <ClientsAndStatsMotion data-motion="wrapper">
      <section className={styles.clientsSection} aria-labelledby="clients-heading">
        <div className="wrap">
          <div className={styles.clientsHeader} data-motion="header">
            <p className={styles.clientsKicker} data-motion="kicker">
              We work with
            </p>
            <h2 id="clients-heading" className={styles.clientsHeading} data-motion="heading">
              550+ Ecommerce Companies Growing with Our Technical Solutions
            </h2>
            <p className={styles.clientsSub} data-motion="desc">
              We work with businesses to streamline processes and enhance efficiency through tailored
              solutions.
            </p>
          </div>
        </div>

        <div className={styles.clientsMarquee} data-motion="marquee">
          <div className={styles.clientsTrack} data-motion="track">
            <div className={styles.clientsGroup}>
              <LogoList alt="Client logo" />
            </div>
            <div className={cx(styles.clientsGroup, styles.clientsGroupDup)} aria-hidden="true">
              <LogoList alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.statsSection} data-motion="stats" aria-label="Company statistics">
        <div className={cx('wrap', styles.statsGrid)}>
          {stats.map(({ value, suffix, label, icon }) => (
            <div className={styles.statItem} key={label} data-motion="statItem">
              <div className={styles.statIcon} data-motion="statIcon">
                <StatIcon name={icon} />
              </div>
              <strong className={styles.statValue}>
                <span data-to={value} data-motion="statCount">
                  {value}
                </span>
                {suffix}
              </strong>
              <span className={styles.statLabel}>{label}</span>
            </div>
          ))}
        </div>
      </section>
    </ClientsAndStatsMotion>
  )
}
