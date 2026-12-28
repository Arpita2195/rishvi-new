import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { partner } from '../../data/content'
import styles from './Partner.module.css'

export function Partner() {
  return (
    <RevealSection className={styles.section} aria-labelledby="partner-heading">
      <div className="wrap">
        <SectionIntro
          id="partner-heading"
          kicker={partner.kicker}
          heading={partner.heading}
          lead={partner.lead}
          centered
        />
        <div className={styles.grid}>
          <div className={styles.card} data-motion="reveal">
            <div className={styles.tile}>
              <img
                src="/uploads/linnworks-certificate.webp"
                alt="Certificate"
                width="340"
                height="240"
                loading="lazy"
                className={cx(styles.award, styles.certificate)}
              />
            </div>
          </div>
          <div className={styles.card} data-motion="reveal" data-delay="0.1">
            <div className={styles.tile}>
              <img
                src="/uploads/linnworks-certified-shield.webp"
                alt="Linnworks Certified Partner"
                width="1536"
                height="1536"
                loading="lazy"
                className={cx(styles.award, styles.badge)}
              />
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  )
}
