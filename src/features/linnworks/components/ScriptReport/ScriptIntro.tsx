import type { ReactNode } from 'react'
import { FlowLines } from '@/shared/components/ui/FlowLines'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import type { ScriptPageData } from '../../linnworks.types'
import styles from '../GuideIntro/GuideIntro.module.css'
import { Photos } from '../GuideIntro/Photos'
import { SetupStepsMotion } from '../GuideIntro/SetupStepsMotion'

/** The top of a script's page: what it reports, how to run it, and its pictures. */
export function ScriptIntro({ page, visual }: { page: ScriptPageData; visual?: ReactNode }) {
  return (
    <RevealSection className={styles.section} aria-labelledby="script-heading">
      <FlowLines className={styles.lines} />
      <div className={cx('wrap', styles.grid)}>
        <div>
          <SectionIntro id="script-heading" kicker="Description" heading={`${page.code} ${page.heading}`} />
          <div className={styles.text} data-motion="reveal-left" data-delay="0.08">
            {page.intro.map(text => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <div>
            <p className={styles.lead} data-motion="reveal">
              {page.stepsHeading}
            </p>
            <SetupStepsMotion>
              <div className={styles.setupWrap}>
                <span className={styles.setupLine} data-motion="setupLine" aria-hidden="true" />
                <ol className={styles.setup}>
                  {page.steps.map(step => (
                    <li key={step} data-motion="setupItem">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </SetupStepsMotion>
          </div>
        </div>
        {visual ?? (page.images && <Photos images={page.images} />)}
      </div>
    </RevealSection>
  )
}
