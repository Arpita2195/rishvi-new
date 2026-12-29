import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { auditRequestHref, auditTopicHref, auditTopics } from '@/shared/config/auditTopics'
import type { ReactNode } from 'react'
import styles from './AuditRequest.module.css'

interface Props {
  heading: string
  note: string
  /** A drawing of the team, until there is a photo of the real one. */
  drawing?: ReactNode
}

/** The way to the request form on the Linnworks Efficiency Audit page; a topic is already chosen there. */
export function AuditRequest({ heading, note, drawing }: Props) {
  return (
    <RevealSection id="request-audit" className={styles.section} aria-labelledby="request-heading">
      <div className="wrap">
        <div className={styles.panel}>
          <div>
            <SectionIntro id="request-heading" kicker="Contact Us" heading={heading} />
            <p className={styles.label}>What Do You Need Help With?</p>
            <ul className={styles.topics}>
              {auditTopics.map((topic, i) => (
                <li key={topic} data-motion="pop" data-delay={Math.min(i * 0.04, 0.3)}>
                  <a href={auditTopicHref(topic)}>{topic}</a>
                </li>
              ))}
            </ul>
            <Button href={auditRequestHref}>Request My Free Audit</Button>
            <p className={styles.note}>{note}</p>
          </div>
          {drawing}
        </div>
      </div>
    </RevealSection>
  )
}
