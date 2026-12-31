import { Blocks, DatabaseZap, GraduationCap, Search } from 'lucide-react'
import type { CSSProperties } from 'react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { keepWhole } from '@/shared/lib/keepWhole'
import { rollout, rolloutSteps } from '../../data/journey'
import styles from './Rollout.module.css'

/** In the order of the steps. */
const icons = [Search, Blocks, DatabaseZap, GraduationCap]

/** Four steps of a stair; the heading stands above the low ones. */
export function Rollout() {
  return (
    <RevealSection className={styles.section} aria-labelledby="rollout-heading">
      <div className="wrap">
        <div className={styles.intro}>
          <SectionIntro id="rollout-heading" kicker={rollout.kicker} heading={rollout.heading} />
        </div>
        <ol className={styles.stair}>
          {rolloutSteps.map(({ title, text }, i) => {
            const Icon = icons[i]
            return (
              <li key={title} className={styles.step} style={{ '--step': i } as CSSProperties} data-motion="reveal" data-delay={i * 0.12}>
                <div className={styles.top}>
                  <span className={styles.number} aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span className={styles.icon}>
                    <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                </div>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.text}>{keepWhole(text)}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </RevealSection>
  )
}
