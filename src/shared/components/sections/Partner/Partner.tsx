import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import styles from './Partner.module.css'

const partner = {
  kicker: 'Partner',
  heading: 'Linnworks Certified Partner',
  lead: 'Trusted Linnworks Certified Partner delivering expert solutions for your ecommerce needs.',
}

/** The certificate and badge, on the About Us and Linnworks pages. */
export function Partner({ directional, badgeHref, lead = partner.lead }: { directional?: boolean; badgeHref?: string; lead?: string }) {
  const badge = (
    <img
      src="/uploads/linnworks-certified-shield.webp"
      alt="Linnworks Certified Partner"
      width="1536"
      height="1536"
      loading="lazy"
      decoding="async"
      className={cx(styles.award, styles.badge)}
    />
  )

  return (
    <RevealSection className={styles.section} aria-labelledby="partner-heading">
      <div className="wrap">
        <SectionIntro
          id="partner-heading"
          kicker={partner.kicker}
          heading={partner.heading}
          lead={lead}
          centered
        />
        <div className={styles.grid}>
          <div className={styles.card} data-motion={directional ? 'reveal-left' : 'reveal'}>
            <div className={styles.tile}>
              <img
                src="/uploads/linnworks-certificate.webp"
                alt="Linnworks Certified Partner certificate of Rishvi"
                width="340"
                height="240"
                loading="lazy"
                decoding="async"
                className={cx(styles.award, styles.certificate)}
              />
            </div>
          </div>
          <div className={styles.card} data-motion={directional ? 'reveal-right' : 'reveal'} data-delay="0.1">
            <div className={styles.tile}>
              {badgeHref ? (
                <a href={badgeHref} {...externalLinkProps(badgeHref)}>
                  {badge}
                </a>
              ) : (
                badge
              )}
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  )
}
