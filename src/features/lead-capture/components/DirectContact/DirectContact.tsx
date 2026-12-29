import { Mail, Phone } from 'lucide-react'
import { site } from '@/shared/config/site'
import styles from './DirectContact.module.css'

/** The mail address and the phone number, for when a form could not be sent. */
export function DirectContact() {
  return (
    <p className={styles.ways}>
      <a href={`mailto:${site.email}`}>
        <Mail size={18} aria-hidden="true" />
        {site.email}
      </a>
      <a href={`tel:${site.phone}`}>
        <Phone size={18} aria-hidden="true" />
        {site.phone}
      </a>
    </p>
  )
}
