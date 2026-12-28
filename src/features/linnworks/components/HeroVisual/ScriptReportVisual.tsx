import { Database, Download } from 'lucide-react'
import type { ScriptPageData } from '../../linnworks.types'
import base from './HeroVisual.module.css'
import { HeroVisualMotion } from './HeroVisualMotion'
import styles from './ScriptReportVisual.module.css'

/** A small picture of the report: what can be set, the first columns, and the export. */
export function ScriptReportVisual({ page }: { page: ScriptPageData }) {
  // A parameter is written as "@name: what it does"
  const parameters = page.parameters.slice(0, 2).map(text => text.split(':')[0])

  return (
    <HeroVisualMotion className={base.frame}>
      <div className={base.card}>
        <div className={styles.head} data-motion="node">
          <span className={styles.codeWrap}>
            <span className={styles.codeIcon}>
              <Database size={16} strokeWidth={2.2} />
            </span>
            <span className={`${base.title} ${styles.code}`}>{page.code}</span>
          </span>
          <span className={styles.badge}>
            <Download className={styles.arrow} size={14} strokeWidth={2.6} />
            CSV Export
          </span>
        </div>
        {parameters.length > 0 && (
          <div className={styles.chips}>
            {parameters.map(name => (
              <span key={name} className={styles.chip} data-motion="mark">
                {name}
              </span>
            ))}
          </div>
        )}
        <div className={styles.tableWrap}>
          <div className={styles.tableHead}>
            <span>Column</span>
            <span>Preview</span>
          </div>
          <ul className={styles.table}>
            {page.values.slice(0, 5).map(({ column }, i) => (
              <li key={`${column}-${i}`} className={styles.row} data-motion="row" style={{ animationDelay: `${i * 0.6}s` }}>
                <span className={styles.column}>{column}</span>
                <span className={base.bar} style={{ width: `${85 - (i % 3) * 22}%` }} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </HeroVisualMotion>
  )
}
