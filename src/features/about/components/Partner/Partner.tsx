import { partner } from '../../data/content'
import { RevealSection } from '../RevealSection'
import { SectionIntro } from '../SectionIntro'
import { Award } from './Award'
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
            <Award shape={styles.certificate}>
              <img
                src="/uploads/linnworks-certificate.png"
                alt="Certificate"
                width="340"
                height="240"
                loading="lazy"
              />
            </Award>
          </div>
          <div className={styles.card} data-motion="reveal" data-delay="0.1">
            <Award shape={styles.badge}>
              <img
                src="/uploads/linnworks-certified-shield.png"
                alt="Linnworks Certified Partner"
                width="1536"
                height="1536"
                loading="lazy"
              />
            </Award>
          </div>
        </div>
      </div>
    </RevealSection>
  )
}
