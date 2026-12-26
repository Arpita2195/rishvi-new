import { Button } from '@/shared/components/ui/Button'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import styles from './LinnworksPartner.module.css'
import { LinnworksPartnerMotion } from './LinnworksPartnerMotion'

export function LinnworksPartner() {
  return (
    <LinnworksPartnerMotion className={styles.section} aria-labelledby="partner-heading">
      <div className={cx('wrap', styles.grid)}>
        <div className={styles.copy} data-motion="copy">
          <p className={styles.kicker} data-motion="kicker">
            Who we are
          </p>
          <h2 id="partner-heading" className={styles.heading} data-motion="heading">
            Linnworks Certified Partner
          </h2>
          <p className={styles.desc} data-motion="desc">
            Rishvi Ltd is proud to be recognized as a Linnworks Certified Partner, demonstrating our expertise
            and commitment to excellence in providing tailored solutions for Linnworks users.
          </p>
          <div className={styles.actions} data-motion="cta">
            <Button href={pageHref(routes.linnworks)}>
              Linnworks App
            </Button>
          </div>
        </div>

        <div className={styles.visual} data-motion="frameReveal">
          <div className={styles.glow} aria-hidden="true" />
          <div className={styles.certFloat} data-motion="frameFloat">
            <div className={styles.certTilt} data-motion="tilt">
              <div className={styles.certFrame}>
                <div className={styles.certMat}>
                  <img
                    src="/uploads/linnworks-certificate.png"
                    alt="Certificate"
                    width="340"
                    height="240"
                    loading="lazy"
                    className={styles.certImg}
                  />
                </div>
              </div>
              <span className={styles.sheen} aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </LinnworksPartnerMotion>
  )
}
