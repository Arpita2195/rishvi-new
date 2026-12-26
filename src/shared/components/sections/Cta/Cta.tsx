import { ArrowRight } from 'lucide-react'
import { Button } from '@/shared/components/ui/Button'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import styles from './Cta.module.css'
import { CtaMotion } from './CtaMotion'

export function Cta() {
  return (
    <CtaMotion className={styles.section} aria-labelledby="cta-heading">
      <div className="wrap">
        <div className={styles.banner} data-motion="banner">
          <span className={styles.shimmer} data-motion="shimmer" aria-hidden="true" />
          <span className={styles.spotlight} data-motion="spotlight" aria-hidden="true" />
          <span className={cx(styles.orb, styles.orb1)} data-motion="orbOne" aria-hidden="true" />
          <span className={cx(styles.orb, styles.orb2)} data-motion="orbTwo" aria-hidden="true" />
          <span className={cx(styles.ring, styles.ring1)} data-motion="ringOne" aria-hidden="true" />
          <span className={cx(styles.ring, styles.ring2)} data-motion="ringTwo" aria-hidden="true" />

          <div className={styles.content}>
            <h2 id="cta-heading" className={styles.heading} data-motion="heading">
              Our experts can guide you on what&apos;s best for Your Business&apos; Growth!
            </h2>
            <div className={styles.btnWrap} data-motion="btnWrap">
              <Button href={pageHref(routes.contactUs)}>
                Get in Touch
                <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </CtaMotion>
  )
}
