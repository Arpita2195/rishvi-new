import { Database, Download } from 'lucide-react'
import { sampleValue } from '../../data/sampleValues'
import { results } from '../../drawings/results'
import type { ScriptPageData } from '../../linnworks.types'
import base from './HeroVisual.module.css'
import { HeroVisualMotion } from './HeroVisualMotion'
import styles from './ScriptReportVisual.module.css'

/** A small picture of the report: what can be set, the first columns with sample values, and what the report shows. */
export function ScriptReportVisual({ page }: { page: ScriptPageData }) {
  // A parameter is written as "@name: what it does"
  const parameters = page.parameters.slice(0, 2).map(text => text.split(':')[0])
  // A report with only a few columns shows more than one record
  const columns = page.values.slice(0, 6)
  const rows = Array.from({ length: Math.max(1, Math.floor(6 / columns.length)) }, (_, record) =>
    columns.map(({ column }) => ({ column, value: sampleValue(column, record + 1) })),
  ).flat()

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
            {rows.map(({ column, value }, i) => (
              <li key={`${column}-${i}`} className={styles.row} data-motion="row" style={{ animationDelay: `${i * 0.6}s` }}>
                <span className={styles.column}>{column}</span>
                <span className={styles.value}>{value}</span>
              </li>
            ))}
          </ul>
        </div>
        {results[page.slug] && (
          <div className={base.result} data-motion="node">
            {results[page.slug]}
          </div>
        )}
      </div>
    </HeroVisualMotion>
  )
}
