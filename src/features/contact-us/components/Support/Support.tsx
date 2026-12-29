import { Mail } from 'lucide-react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { agreementNote, hoursNote, support, supportHours, supportNotes, ticket } from '../../data/content'
import { Priorities } from './Priorities'
import styles from './Support.module.css'

/** Support hours, how to raise a ticket and how fast the team answers. Keeps the live page's #support address. */
export function Support() {
  return (
    <RevealSection id="support" className={styles.section} aria-labelledby="support-heading">
      <div className="wrap">
        <div className={styles.top}>
          <SectionIntro id="support-heading" kicker={support.kicker} heading={support.heading} />
          <div className={cx('prose', styles.hours)} data-motion="reveal" data-delay="0.1">
            {supportHours.map(({ term, text }) => (
              <p key={term}>
                <strong>{term}</strong> {text}
              </p>
            ))}
            <p>{hoursNote}</p>
          </div>
        </div>

        <div className={styles.ticket} data-motion="reveal">
          <span className={styles.icon}>
            <Mail size={22} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <p>
            <strong>{ticket.term}</strong> {ticket.before} <a href={`mailto:${ticket.email}`}>{ticket.email}</a>{' '}
            {ticket.after}
          </p>
        </div>

        <Priorities />

        <div className={styles.notes} data-motion="reveal">
          {supportNotes.map(({ term, text }) => (
            <p key={term}>
              <strong>{term}</strong> {text}
            </p>
          ))}
          <p>{agreementNote}</p>
        </div>
      </div>
    </RevealSection>
  )
}
