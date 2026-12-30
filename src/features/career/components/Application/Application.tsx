import type { ReactNode } from 'react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { application } from '../../data/content'
import styles from './Application.module.css'

/** Invites visitors to apply, with the form that the route passes in. */
export function Application({ form }: { form: ReactNode }) {
  return (
    <RevealSection className={styles.section} aria-labelledby="application-heading">
      <div className="wrap">
        <div className={styles.panel}>
          <SectionIntro
            id="application-heading"
            kicker={application.kicker}
            heading={application.heading}
            lead={application.text}
          />
          <div data-motion="reveal" data-delay="0.1">
            {form}
          </div>
        </div>
      </div>
    </RevealSection>
  )
}
