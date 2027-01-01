import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { certifications } from '@/shared/config/certifications'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import styles from './Certification.module.css'
import { CertificationMotion } from './CertificationMotion'

interface CertificationProps {
  intro?: { kicker?: string; heading: string; lead: string }
  /** Without the sentence under each logo. */
  logosOnly?: boolean
}

const standardIntro = {
  kicker: 'Certification',
  heading: 'Quality Standards & Accreditations',
  lead: 'Committed to excellence through certified processes and validated performance.',
}

/** The certificates of the company. */
export function Certification({ intro = standardIntro, logosOnly }: CertificationProps) {
  return (
    <CertificationMotion className={styles.section} aria-labelledby="certification-heading">
      <div className="wrap">
        <SectionIntro id="certification-heading" {...intro} centered />

        <div className={cx(styles.grid, logosOnly && styles.logosOnly)} data-motion="grid">
          {certifications.map(({ image, width, height, alt, text }) => (
            <div className={styles.cardSlot} key={alt} data-motion="slot">
              <article className={styles.card}>
                <img src={image} alt={alt} width={width} height={height} loading="lazy" decoding="async" className={styles.logo} />
                {!logosOnly && <p className={styles.desc}>{keepWhole(text)}</p>}
              </article>
            </div>
          ))}
        </div>
      </div>
    </CertificationMotion>
  )
}
