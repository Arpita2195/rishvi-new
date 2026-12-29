import { MousePointerClick } from 'lucide-react'
import { results } from '../../drawings/results'
import type { AppPageData } from '../../linnworks.types'
import base from './HeroVisual.module.css'
import { HeroVisualMotion } from './HeroVisualMotion'
import styles from './OnScreenActionVisual.module.css'
import { CheckMark } from './parts'

/** The Open Orders screen: one button, and the orders are done. */
export function OnScreenActionVisual({ page }: { page: AppPageData }) {
  return (
    <HeroVisualMotion className={base.frame}>
      <div className={base.card}>
        <div className={styles.head} data-motion="node">
          <span className={styles.dots} />
          <span className={base.title}>Open Orders</span>
        </div>
        <div className={styles.toolbar} data-motion="mark">
          <span className={styles.button}>
            <MousePointerClick size={16} strokeWidth={2.4} />
            {page.name}
          </span>
        </div>
        <ul className={styles.orders}>
          {[78, 62, 70].map(width => (
            <li key={width} className={styles.order} data-motion="row">
              <span className={styles.box} />
              <span className={styles.lines}>
                <span className={base.bar} style={{ width: `${width}%` }} />
                <span className={base.bar} style={{ width: `${width - 28}%` }} />
              </span>
              <CheckMark />
            </li>
          ))}
        </ul>
        {results[page.slug] && (
          <div className={base.result} data-motion="node">
            {results[page.slug]}
          </div>
        )}
      </div>
    </HeroVisualMotion>
  )
}
