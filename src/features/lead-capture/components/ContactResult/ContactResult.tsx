import { Banner } from '@/shared/components/sections/Banner'
import { Button } from '@/shared/components/ui/Button'
import { routes } from '@/shared/config/routes'
import { contactText } from '../../data/contact'
import { DirectContact } from '../DirectContact'
import styles from './ContactResult.module.css'

/** What happened to a message; only visitors without JavaScript come here. */
export function ContactResult({ sent }: { sent: boolean }) {
  return (
    <>
      <Banner
        title={sent ? contactText.sentHeading : contactText.failedHeading}
        trail={[{ label: 'Contact Us', href: routes.contactUs }]}
      />
      <section aria-label="Contact Us">
        <div className={`wrap ${styles.box}`}>
          <p className={styles.text}>{sent ? contactText.sentText : contactText.failedBack}</p>
          {sent ? <Button href={routes.home}>Go to homepage</Button> : <DirectContact />}
        </div>
      </section>
    </>
  )
}
