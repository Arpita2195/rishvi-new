import { Button } from '@/shared/components/ui/Button'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { partner } from '../../data/partner'
import { FreeCorners } from './FreeCorners'
import { Waves } from './Waves'
import { Laptop } from './laptop/Laptop'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.section} aria-label="Introduction" data-fills-corners>
      <Waves />
      <div className={cx('wrap', styles.inner)}>
        <div className={styles.copy}>
          <p className={styles.kicker}>
            Linnworks Certified Partners
          </p>
          <h1 className={styles.title}>
            Unlocking Potential with Advanced{' '}
            <span className={styles.accent}>Linnworks &amp; IT Expertise</span>
          </h1>
          <p className={styles.desc}>
            Your trusted partner for custom Linnworks scripts
          </p>
          <div className={styles.actions}>
            <Button href={pageHref(routes.contactUs)}>
              Request For Demo
            </Button>
            <p className={styles.certified}>
              <img src="/uploads/linnworks-certified-shield-small.webp" alt="Linnworks Certified Partner" width="192" height="192" />
              {partner.since}
            </p>
          </div>
        </div>
        <Laptop className={styles.laptop} />
      </div>
      <FreeCorners />
    </section>
  )
}
