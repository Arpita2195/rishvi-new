import { cx } from '@/shared/lib/cx'
import { certifications } from '../../data/certifications'
import styles from './Certification.module.css'
import { CertificationMotion } from './CertificationMotion'

export function Certification() {
  return (
    <CertificationMotion className={styles.section} aria-labelledby="certification-heading">
      <div className="wrap">
        <div className={styles.header} data-motion="header">
          <p className={cx('pill', styles.kicker)} data-motion="kicker">
            Certification
          </p>
          <h2 id="certification-heading" className={styles.heading} data-motion="heading">
            Quality Standards &amp; Accreditations
          </h2>
          <p className={styles.sub} data-motion="sub">
            Committed to excellence through certified processes and validated performance.
          </p>
        </div>

        <div className={styles.grid} data-motion="grid">
          {certifications.map(({ image, width, height, alt, text }) => (
            <div className={styles.cardSlot} key={alt} data-motion="slot">
              <article className={styles.card}>
                <img src={image} alt={alt} width={width} height={height} loading="lazy" className={styles.logo} />
                <p className={styles.desc}>{text}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </CertificationMotion>
  )
}
