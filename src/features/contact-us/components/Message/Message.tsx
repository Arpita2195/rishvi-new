import type { ReactNode } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { contactFormUrl } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { message } from '../../data/content'
import styles from './Message.module.css'
import { MessageMotion } from './MessageMotion'
import { MessageScene } from './MessageScene'

/** The contact form. Until it can deliver messages, a button to the one on the current website instead. */
export function Message({ form }: { form?: ReactNode }) {
  return (
    <RevealSection className={styles.section} aria-labelledby="message-heading">
      <div className={cx('wrap', styles.grid, Boolean(form) && styles.withForm)}>
        <div>
          <SectionIntro id="message-heading" kicker={message.kicker} heading={message.heading} />
          <div className={form ? undefined : styles.action} data-motion="reveal" data-delay="0.1">
            {form ?? (
              <Button href={contactFormUrl} target="_blank" rel="noopener">
                {message.button}
              </Button>
            )}
          </div>
        </div>
        <MessageMotion className={styles.scene}>
          <MessageScene />
        </MessageMotion>
      </div>
    </RevealSection>
  )
}
