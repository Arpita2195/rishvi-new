import type { CSSProperties } from 'react'
import type { LucideIcon } from 'lucide-react'
import { CareerStepsMotion } from './CareerStepsMotion'
import styles from './CareerSteps.module.css'

export interface CareerStep {
  icon: LucideIcon
  title: string
  text: string
}

/** The person who climbs the stairs (on narrow screens: follows the path). */
function Climber() {
  return (
    <svg className={styles.climber} data-motion="climber" viewBox="0 0 44 74" aria-hidden="true" focusable="false">
      <ellipse cx="22" cy="67" rx="17" ry="6" className={styles.contact} />
      <path className={styles.body} d="M9 66 C9 41 10 25 22 25 C34 25 35 41 35 66 C30 72 14 72 9 66Z" />
      <path className={styles.bodyShade} d="M25 25 C34 27 35 41 35 66 C32 70 28 71 24 71 C29 56 29 38 25 25Z" />
      <circle cx="22" cy="13" r="11" className={styles.head} />
    </svg>
  )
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
 * Reasons to join, as a staircase. On wide screens each reason is the front of a step;
 * on narrow screens they follow each other along a path.
 */
export function CareerSteps({ steps }: { steps: readonly CareerStep[] }) {
  return (
    <CareerStepsMotion className={styles.stairs} style={{ '--steps': steps.length } as CSSProperties}>
      <ol className={styles.list}>
        {steps.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className={styles.step} data-motion="step" style={{ '--i': i } as CSSProperties}>
            <span className={styles.tread} aria-hidden="true" />
            {i === steps.length - 1 && <Flag />}
            <div className={styles.front}>
              <Icon className={styles.mark} strokeWidth={1} aria-hidden="true" />
              <Icon className={styles.icon} size={30} strokeWidth={1.5} aria-hidden="true" />
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.text}>{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <span className={styles.path} aria-hidden="true">
        <span className={styles.pathDone} data-motion="path" />
      </span>
      <Climber />
    </CareerStepsMotion>
  )
}
