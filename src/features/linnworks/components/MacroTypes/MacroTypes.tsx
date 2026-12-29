import { CalendarClock, Workflow } from 'lucide-react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { macroTypes, strengths } from '../../data/content'
import { GlowList, glowStyles } from '@/shared/components/ui/GlowList'
import { Strengths } from '../Strengths'
import styles from './MacroTypes.module.css'

const icons = [Workflow, CalendarClock]

/** What a macro is, its two types, and three reasons to have Rishvi write them. */
export function MacroTypes() {
  return (
    <RevealSection className={styles.section} aria-labelledby="types-heading">
      <div className="wrap">
        <div className={styles.grid}>
          <div>
            <SectionIntro id="types-heading" kicker={macroTypes.kicker} heading={macroTypes.heading} />
            <p className={cx('prose', styles.text)} data-motion="reveal-left" data-delay="0.1">
              {macroTypes.text}
            </p>
          </div>
          <div>
            <p className={styles.lead} data-motion="reveal-right">
              {macroTypes.lead}
            </p>
            <GlowList className={styles.types}>
              {macroTypes.types.map((text, i) => {
                const Icon = icons[i]!
                return (
                  <li key={text} data-motion="reveal-right" data-delay={i * 0.12}>
                    <div className={`${styles.card} ${glowStyles.card}`} data-motion="card">
                      <span className={glowStyles.glow} data-motion="glow" aria-hidden="true" />
                      <span className={styles.icon} aria-hidden="true">
                        <Icon size={24} strokeWidth={1.9} />
                      </span>
                      <p>{text}</p>
                    </div>
                  </li>
                )
              })}
            </GlowList>
          </div>
        </div>
        <Strengths items={strengths} />
      </div>
    </RevealSection>
  )
}
