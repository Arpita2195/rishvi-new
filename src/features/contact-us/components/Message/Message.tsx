import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { contactFormUrl } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { message } from '../../data/content'
import styles from './Message.module.css'
import { MessageMotion } from './MessageMotion'
import { MessageScene } from './MessageScene'

/** Leads to the contact form, which is still on the current website and opens in a new tab. */
export function Message() {
  return (
    <RevealSection className={styles.section} aria-labelledby="message-heading">
      <div className={cx('wrap', styles.grid)}>
        <div>
          <SectionIntro id="message-heading" kicker={message.kicker} heading={message.heading} />
          <div className={styles.action} data-motion="reveal" data-delay="0.1">
            <Button href={contactFormUrl} target="_blank" rel="noopener">
              {message.button}
            </Button>
          </div>
        </div>
        <MessageMotion className={styles.scene}>
          <MessageScene />
        </MessageMotion>
      </div>
    </RevealSection>
  )
}
