import { BackgroundVideo } from '@/shared/components/ui/BackgroundVideo'
import { Button } from '@/shared/components/ui/Button'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import styles from './Hero.module.css'
import { HeroMotion } from './HeroMotion'

export function Hero() {
  return (
    <HeroMotion className={styles.section} aria-label="Introduction">
      <div className={styles.media} data-motion="bgIntro" aria-hidden="true">
        <div className={styles.bgParallax} data-motion="bgParallax">
          <BackgroundVideo
            className={styles.frame}
            src="/hero-automation.mp4"
            smallSrc="/hero-automation-small.mp4"
            poster="/hero-automation.webp"
          >
            <picture>
              <source srcSet="/hero-automation.webp" type="image/webp" />
              <img
                src="/hero-automation.jpg"
                alt=""
                width="1600"
                height="900"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className={styles.poster}
              />
            </picture>
          </BackgroundVideo>
        </div>
      </div>

      <div className={styles.overlay} data-motion="overlay" aria-hidden="true" />

      <div className={cx('wrap', styles.inner)}>
        <div className={styles.copy} data-motion="copyParallax">
          <p className={styles.kicker} data-motion="kicker">
            Linnworks Certified Partners
          </p>
          <h1 className={styles.title} data-motion="heading">
            Unlocking Potential with Advanced{' '}
            <span className={styles.accent}>Linnworks &amp; IT Expertise</span>
          </h1>
          <p className={styles.desc} data-motion="desc">
            Your Trusted Partner for Linnworks Custom Script Service Provider
          </p>
          <div className={styles.cta} data-motion="cta">
            <Button className={styles.button} href={pageHref(routes.contactUs)}>
              Request For Demo
            </Button>
          </div>
        </div>
      </div>
    </HeroMotion>
  )
}
