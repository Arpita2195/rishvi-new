import { cx } from '@/shared/lib/cx'
import { ShapeShadow } from '../ShapeShadow'
import styles from './Faq.module.css'
import { FaqMotion } from './FaqMotion'
import { FaqStack } from './FaqStack'

const BLOB_PATH =
  'M 0.28,0.09 C 0.44,0.01 0.62,0.01 0.78,0.06 C 0.91,0.10 0.96,0.25 0.95,0.42 C 0.94,0.59 0.97,0.76 0.86,0.87 C 0.75,0.98 0.61,0.93 0.48,0.90 C 0.34,0.87 0.24,0.92 0.12,0.84 C 0.01,0.76 0.02,0.58 0.10,0.44 C 0.17,0.31 0.14,0.16 0.28,0.09 Z'

export function Faq() {
  return (
    <FaqMotion className={styles.section} aria-labelledby="faq-heading">
      <svg width="0" height="0" aria-hidden="true" className={styles.clipDefs} focusable="false">
        <defs>
          <clipPath id="faq-organic-clip" clipPathUnits="objectBoundingBox">
            <path d={BLOB_PATH} />
          </clipPath>
        </defs>
      </svg>

      <div className={cx('wrap', styles.layout)}>
        <div className={styles.intro} data-motion="intro">
          <p className={styles.kicker} data-motion="kicker">
            Need help?
          </p>
          <h2 id="faq-heading" className={styles.heading} data-motion="heading">
            Frequently Asked Questions
          </h2>
          <div className={styles.visualStage} data-motion="imageWrap">
            <div className={styles.visualGlow} aria-hidden="true" />
            <div className={styles.visualEcho} aria-hidden="true" />
            <span className={cx(styles.floatOrb, styles.floatOrb1)} data-motion="orbOne" aria-hidden="true" />
            <span className={cx(styles.floatOrb, styles.floatOrb2)} data-motion="orbTwo" aria-hidden="true" />
            <div className={styles.visualFloat} data-motion="imageFloat">
              <div className={styles.visualFrame}>
                <ShapeShadow id="faq-shadow" path={BLOB_PATH} />
                <div className={styles.visualMask}>
                  <picture>
                    <source srcSet="/faq-3d-visual.webp" type="image/webp" />
                    <img
                      src="/faq-3d-visual.jpg"
                      alt="3D illustration of floating question marks and chat bubbles"
                      width="1152"
                      height="864"
                      loading="lazy"
                      className={styles.visualImg}
                    />
                  </picture>
                </div>
              </div>
            </div>
          </div>
        </div>

        <FaqStack />
      </div>
    </FaqMotion>
  )
}
