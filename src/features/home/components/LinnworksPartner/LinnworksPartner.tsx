import { Button } from '@/shared/components/ui/Button'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import styles from './LinnworksPartner.module.css'
import { LinnworksPartnerMotion } from './LinnworksPartnerMotion'

export function LinnworksPartner() {
  return (
    <LinnworksPartnerMotion className={styles.section} aria-labelledby="partner-heading">
      <div className={cx('wrap', styles.grid)}>
        <div className={styles.copy}>
          <SectionIntro
            id="partner-heading"
            kicker="Who we are"
            heading="Linnworks Certified Partner"
            lead="Rishvi Ltd is proud to be recognized as a Linnworks Certified Partner, demonstrating our expertise and commitment to excellence in providing tailored solutions for Linnworks users."
          />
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
