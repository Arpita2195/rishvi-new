import { Button } from '@/shared/components/ui/Button'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { AboutOrbit } from './AboutOrbit'
import styles from './AboutUs.module.css'
import { AboutUsMotion } from './AboutUsMotion'

export function AboutUs() {
  return (
    <AboutUsMotion className={styles.section} aria-labelledby="about-us-heading">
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
          <AboutOrbit />
        </div>
      </div>
    </AboutUsMotion>
  )
}
