import { Button } from '@/shared/components/ui/Button'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { City } from './city/City'
import { CityMotion } from './city/CityMotion'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.section} aria-label="Introduction" data-fills-corners>
      <CityMotion className={styles.scene}>
        <City />
      </CityMotion>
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
            Your Trusted Partner for Linnworks Custom Script Service Provider
          </p>
          <div className={styles.cta}>
            <Button href={pageHref(routes.contactUs)}>
              Request For Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
