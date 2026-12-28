import { ArrowRight } from 'lucide-react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { keepWhole } from '@/shared/lib/keepWhole'
import { channels } from '../../data/content'
import styles from './Channels.module.css'
import { ChannelsMotion } from './ChannelsMotion'
import { drawings } from './drawings'

/** WhatsApp, email and phone. The whole card opens its link. */
export function Channels() {
  return (
    <RevealSection className={styles.section} aria-label="Contact Us">
      <ChannelsMotion className={cx('wrap', styles.cards)}>
        {channels.map(({ drawing, title, text, action, href }) => {
          const Drawing = drawings[drawing]
          return (
            <article key={drawing} className={styles.card}>
              <div className={styles.drawing} data-motion="drawing" aria-hidden="true">
                <Drawing />
              </div>
              <h2 className={styles.title}>{title}</h2>
              <p className={styles.text}>{keepWhole(text)}</p>
              <a className={styles.action} href={href} {...externalLinkProps(href)}>
                {action}
                <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </a>
            </article>
          )
        })}
      </ChannelsMotion>
    </RevealSection>
  )
}
