import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { keepWhole } from '@/shared/lib/keepWhole'
import { certifications } from '../../data/certifications'
import styles from './Certification.module.css'
import { CertificationMotion } from './CertificationMotion'

export function Certification() {
  return (
    <CertificationMotion className={styles.section} aria-labelledby="certification-heading">
      <div className="wrap">
        <SectionIntro
          id="certification-heading"
          kicker="Certification"
          heading="Quality Standards & Accreditations"
          lead="Committed to excellence through certified processes and validated performance."
          centered
        />

        <div className={styles.grid} data-motion="grid">
          {certifications.map(({ image, width, height, alt, text }) => (
            <div className={styles.cardSlot} key={alt} data-motion="slot">
              <article className={styles.card}>
                <img src={image} alt={alt} width={width} height={height} loading="lazy" className={styles.logo} />
                <p className={styles.desc}>{keepWhole(text)}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </CertificationMotion>
  )
}
