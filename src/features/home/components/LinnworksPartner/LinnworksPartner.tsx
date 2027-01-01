import { Button } from '@/shared/components/ui/Button'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import { partner } from '../../data/partner'
import { CertificateButton } from './CertificateButton'
import styles from './LinnworksPartner.module.css'
import { LinnworksPartnerMotion } from './LinnworksPartnerMotion'

/** The official partner mark first, as partner agencies show it, with the certificate as its proof. */
export function LinnworksPartner() {
  return (
    <LinnworksPartnerMotion className={styles.section} aria-labelledby="partner-heading">
      <div className={cx('wrap', styles.grid)}>
        <div>
          <SectionIntro id="partner-heading" kicker={partner.kicker} heading={partner.heading} />
          <p className={styles.lead} data-motion="reveal" data-delay="0.1">
            {keepWhole(partner.lead)}
          </p>
          <div className={styles.actions} data-motion="cta">
            <Button href={pageHref(routes.linnworks)}>{partner.button}</Button>
          </div>
        </div>

        <figure className={styles.proof} data-motion="side">
          <img
            className={styles.badge}
            src="/uploads/linnworks-certified-shield.webp"
            alt="Linnworks Certified Partner badge"
            width="1536"
            height="1536"
            loading="lazy"
            decoding="async"
          />
          <CertificateButton
            src="/uploads/linnworks-certificate.webp"
            alt="Linnworks Certified Partner certificate of Rishvi"
            caption={partner.since}
          />
          <figcaption>{partner.since}</figcaption>
        </figure>
      </div>
    </LinnworksPartnerMotion>
  )
}
