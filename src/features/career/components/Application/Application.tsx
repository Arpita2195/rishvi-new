import { ArrowRight } from 'lucide-react'
import { Button } from '@/shared/components/ui/Button'
import { FlowLines } from '@/shared/components/ui/FlowLines'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { applicationFormUrl } from '@/shared/config/routes'
import { application } from '../../data/content'
import styles from './Application.module.css'

/** Invites visitors to apply. The form itself is still on the current website and opens in a new tab. */
export function Application() {
  return (
    <RevealSection className={styles.section} aria-labelledby="application-heading">
      <div className="wrap">
        <div className={styles.panel}>
          <FlowLines className={styles.lines} />
          <SectionIntro
            id="application-heading"
            kicker={application.kicker}
            heading={application.heading}
            lead={application.text}
          />
          <div data-motion="reveal" data-delay="0.3">
            <Button href={applicationFormUrl} target="_blank" rel="noopener" className={styles.button}>
              {application.button}
              <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </RevealSection>
  )
}
