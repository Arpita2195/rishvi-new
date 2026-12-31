import type { CSSProperties } from 'react'
import type { LucideIcon } from 'lucide-react'
import { keepWhole } from '@/shared/lib/keepWhole'
import { Climber } from './Climber'
import { CareerStepsMotion } from './CareerStepsMotion'
import styles from './CareerSteps.module.css'

export interface CareerStep {
  icon: LucideIcon
  title: string
  text: string
}

function Flag() {
  return (
    <svg className={styles.flag} data-motion="flag" viewBox="0 0 64 104" aria-hidden="true" focusable="false">
      <rect x="4" y="2" width="4" height="100" rx="2" className={styles.pole} />
      <path className={styles.cloth} d="M8 6 C24 0 36 14 62 7 L62 47 C36 54 24 40 8 46Z" />
      <image href="/logo-icon-white.svg" x="21" y="13" width="28" height="28" />
    </svg>
  )
}

/**
 * Reasons to join, as a staircase. On wide screens each reason is the front of a step; on narrow screens
 * the reason of the step the person is on stands above the stairs. Without movement, narrow screens get a list.
 */
export function CareerSteps({ steps }: { steps: readonly CareerStep[] }) {
  return (
    <CareerStepsMotion
      trackClassName={styles.track}
      className={styles.stairs}
      style={{ '--steps': steps.length } as CSSProperties}
    >
      <ol className={styles.list}>
        {steps.map(({ icon: Icon, title, text }, i) => (
          <li
            key={title}
            className={styles.step}
            data-motion="step"
            // The first reason can be read before the script starts; CareerStepsMotion moves it on
            data-current={i === 0 ? '' : undefined}
            style={{ '--i': i } as CSSProperties}
          >
            <span className={styles.tread} aria-hidden="true" />
            {i < steps.length - 1 && (
              <span className={styles.stairway} aria-hidden="true">
                <span className={styles.stairwayInner} data-motion="stairway">
                  <span className={styles.block} />
                  <span className={styles.block} />
                </span>
              </span>
            )}
            {i === steps.length - 1 && <Flag />}
            <div className={styles.front}>
              <Icon className={styles.mark} strokeWidth={1} aria-hidden="true" />
              <Icon className={styles.icon} size={30} strokeWidth={1.5} aria-hidden="true" />
              <div className={styles.words}>
                <h3 className={styles.title}>{keepWhole(title)}</h3>
                <p className={styles.text}>{keepWhole(text)}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <span className={styles.path} aria-hidden="true">
        <span className={styles.pathDone} />
      </span>
      <Climber className={styles.climber} />
    </CareerStepsMotion>
  )
}
