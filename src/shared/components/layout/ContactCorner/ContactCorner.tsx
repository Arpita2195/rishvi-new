import { WhatsAppIcon } from '@/shared/components/ui/WhatsAppIcon'
import { site } from '@/shared/config/site'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { ChatButton } from './ChatButton'
import styles from './ContactCorner.module.css'

/** The two round buttons that stay in the bottom corners of every page: WhatsApp and the chat. */
export function ContactCorner() {
  return (
    <aside aria-label="Quick contact">
      <a
        href={site.whatsapp.href}
        className={cx(styles.button, styles.whatsapp)}
        aria-label={`WhatsApp ${site.whatsapp.label}, opens in a new tab`}
        {...externalLinkProps(site.whatsapp.href)}
      >
        <WhatsAppIcon size={28} />
      </a>
      <ChatButton />
    </aside>
  )
}
