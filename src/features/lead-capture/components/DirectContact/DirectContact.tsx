import { Mail, Phone } from 'lucide-react'
import { WhatsAppIcon } from '@/shared/components/ui/WhatsAppIcon'
import { site } from '@/shared/config/site'
import { externalLinkProps } from '@/shared/lib/externalLink'
import styles from './DirectContact.module.css'

/** The mail address, the phone number and WhatsApp, for when a form could not be sent. */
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
      <a href={site.whatsapp.href} {...externalLinkProps(site.whatsapp.href)}>
        <WhatsAppIcon size={18} />
        WhatsApp
      </a>
    </p>
  )
}
