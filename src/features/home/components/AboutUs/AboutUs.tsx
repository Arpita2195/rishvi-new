import { BackgroundVideo } from '@/shared/components/ui/BackgroundVideo'
import { Button } from '@/shared/components/ui/Button'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { ShapeShadow } from '../ShapeShadow'
import styles from './AboutUs.module.css'
import { AboutUsMotion } from './AboutUsMotion'

const ORGANIC_PATH =
  'M 0.34,0.06 C 0.48,0.00 0.66,0.01 0.80,0.05 C 0.93,0.09 0.99,0.22 0.98,0.38 C 0.97,0.56 0.96,0.78 0.83,0.91 C 0.72,0.99 0.56,0.88 0.43,0.85 C 0.30,0.82 0.21,0.95 0.11,0.90 C 0.01,0.85 0.01,0.65 0.13,0.45 C 0.23,0.29 0.22,0.11 0.34,0.06 Z'

export function AboutUs() {
  return (
    <AboutUsMotion className={styles.section} aria-labelledby="about-us-heading">
      <svg width="0" height="0" aria-hidden="true" className={styles.clipDefs} focusable="false">
        <defs>
          <clipPath id="about-organic-clip" clipPathUnits="objectBoundingBox">
            <path d={ORGANIC_PATH} />
          </clipPath>
        </defs>
      </svg>

      <div className={cx('wrap', styles.grid)}>
        <div className={styles.copy}>
          <SectionIntro
            id="about-us-heading"
            kicker="About us"
            heading="Odoo, E-Invoicing and Software from One Team"
            lead="Linnworks is only one part of an online business. We also set up Odoo, prepare companies for UK and UAE e-invoicing, and build the websites and software around them."
          />
          <div className={styles.actions} data-motion="cta">
            <Button href={pageHref(routes.aboutUs)}>
              About Rishvi
            </Button>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.glow} aria-hidden="true" />
          <div className={styles.shapeEcho} aria-hidden="true" />
          <div className={styles.videoFrame} data-motion="videoReveal">
            <ShapeShadow id="about-shadow" path={ORGANIC_PATH} />
            <div className={styles.videoStage}>
              <BackgroundVideo
                className={styles.videoParallax}
                data-motion="videoParallax"
                src="/about-team.mp4"
                poster="/about-poster.webp"
                videoClassName={styles.video}
              >
                <picture>
                  <source srcSet="/about-poster.webp" type="image/webp" />
                  <img
                    src="/about-poster.jpg"
                    alt="Team collaborating around a laptop in an office"
                    width="1024"
                    height="576"
                    loading="lazy"
                    decoding="async"
                    className={styles.posterImg}
                  />
                </picture>
              </BackgroundVideo>
              <div className={styles.videoScrim} aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </AboutUsMotion>
  )
}
