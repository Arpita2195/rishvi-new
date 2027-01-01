import { Mail, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { WhatsAppIcon } from '@/shared/components/ui/WhatsAppIcon'
import { site } from '@/shared/config/site'
import { externalLinkProps } from '@/shared/lib/externalLink'
import styles from './ContactLabel.module.css'
import { ContactLabelMotion } from './ContactLabelMotion'

/** The widths of the lines and gaps of the bar code. */
const BARS = [3, 2, 1, 3, 2, 1, 4, 2, 1, 1, 3, 2, 2, 1, 1, 3, 4, 1, 2, 2, 1, 1, 3, 1, 2, 3, 1, 2, 4, 1, 1, 2, 3, 2, 1, 1, 2, 3, 1, 2, 3]

/** The contact form as the shipping label of a parcel to Rishvi. The route passes in the form. */
export function ContactLabel({ form }: { form: ReactNode }) {
  let x = 0
  const bars = BARS.map((width, i) => {
    const bar = { x, width }
    x += width
    return i % 2 === 0 ? bar : null
  })
  return (
    <ContactLabelMotion className={styles.section} aria-labelledby="contact-label-heading">
      <div className="wrap">
        <div className={styles.parcel}>
          <span className={styles.tape} aria-hidden="true" />
          <div className={styles.label} data-motion="label">
            <div className={styles.from}>
              <SectionIntro id="contact-label-heading" kicker="Contact Us" heading="Send Us a Message" />
              {form}
            </div>

            <div className={styles.to}>
              <svg className={styles.stamp} viewBox="0 0 120 120" aria-hidden="true" data-motion="stamp">
                <circle className={styles.ring} cx="60" cy="60" r="55" />
                <circle className={styles.ringThin} cx="60" cy="60" r="47" />
                <image href="/logo-icon.svg" x="30" y="30" width="60" height="60" />
              </svg>
              <p className={styles.word}>To</p>
              <p className={styles.name}>Rishvi Ltd</p>
              <a href={`mailto:${site.email}`}>
                <Mail size={19} aria-hidden="true" />
                {site.email}
              </a>
              <a href={`tel:${site.phone}`}>
                <Phone size={19} aria-hidden="true" />
                {site.phone}
              </a>
              <a href={site.whatsapp.href} {...externalLinkProps(site.whatsapp.href)}>
                <WhatsAppIcon size={19} />
                WhatsApp
              </a>
              <p className={styles.hours}>Monday to Friday, 9am to 6pm UK time</p>
              <svg className={styles.code} viewBox={`0 0 ${x} 26`} preserveAspectRatio="none" aria-hidden="true">
                {bars.map(bar => bar && <rect key={bar.x} {...bar} height="26" />)}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </ContactLabelMotion>
  )
}
