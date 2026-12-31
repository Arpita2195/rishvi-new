import type { ReactNode } from 'react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { message } from '../../data/content'
import styles from './Message.module.css'
import { MessageMotion } from './MessageMotion'
import { MessageScene } from './MessageScene'

/** The contact form, which the route passes in. */
export function Message({ form }: { form: ReactNode }) {
  return (
    <RevealSection className={styles.section} aria-labelledby="message-heading">
      <div className={cx('wrap', styles.grid)}>
        <div className={styles.formCard} data-motion="reveal">
          <SectionIntro id="message-heading" kicker={message.kicker} heading={message.heading} />
          <div className={styles.formBody} data-motion="reveal" data-delay="0.1">
            {form}
          </div>
        </div>
        <MessageMotion className={styles.scene}>
          <MessageScene />
        </MessageMotion>
      </div>
    </RevealSection>
  )
}
