import type { ReactNode } from 'react'
import { readItems } from '../../readItems'
import styles from './Steps.module.css'
import { StepsMotion } from './StepsMotion'

/** A numbered list as a path from step to step. */
export function Steps({ children }: { children?: ReactNode }) {
  return (
    <StepsMotion className={styles.path}>
      <span className={styles.track} aria-hidden="true">
        <span className={styles.line} data-motion="line" />
      </span>
      <ol className={styles.steps}>
        {readItems(children).map(({ key, title, mark, text }, i) => (
          <li key={key} data-motion="step">
            <span className={styles.number} aria-hidden="true">
              {i + 1}
            </span>
            <div className={styles.words}>
              {title && (
                <h3 className={styles.title}>
                  {title}
                  {mark}
                </h3>
              )}
              {text}
            </div>
          </li>
        ))}
      </ol>
    </StepsMotion>
  )
}
