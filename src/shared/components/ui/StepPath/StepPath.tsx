import type { ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import styles from './StepPath.module.css'
import { StepPathMotion } from './StepPathMotion'

export interface PathStep {
  key: string
  title?: ReactNode
  content: ReactNode
  /** A drawing of the step. */
  scene?: ReactNode
}

interface StepPathProps {
  steps: readonly PathStep[]
  /** columns: the text beside the title. row: the steps side by side, on wide screens. */
  layout?: 'columns' | 'row'
}

/** Numbered steps on a line that draws itself with the scroll. */
export function StepPath({ steps, layout }: StepPathProps) {
  const row = layout === 'row'
  return (
    <StepPathMotion className={cx(styles.path, layout && styles[layout])} row={row}>
      <span className={styles.track} aria-hidden="true">
        <span className={styles.line} data-motion="line" />
      </span>
      <ol className={styles.steps}>
        {steps.map(({ key, title, content, scene }, i) => (
          <li key={key} className={scene ? styles.withScene : undefined} data-motion="step">
            {scene && <div className={styles.scene}>{scene}</div>}
            <span className={styles.number} aria-hidden="true">
              {i + 1}
            </span>
            <div className={cx(!row && 'prose', styles.words)}>
              {title && <h3 className={styles.title}>{keepWhole(title)}</h3>}
              {content}
            </div>
          </li>
        ))}
      </ol>
    </StepPathMotion>
  )
}
