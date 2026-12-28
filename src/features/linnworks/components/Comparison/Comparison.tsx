import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { RowsMotion } from '../ScriptReport/RowsMotion'
import styles from '../ScriptReport/ScriptReport.module.css'

interface Props {
  /** Leave out when the section above already has the heading. */
  heading?: string
  columns: string[]
  /** One cell for each column. */
  rows: string[][]
}

/** Two or three things side by side, row by row. */
export function Comparison({ heading, columns, rows }: Props) {
  return (
    <RevealSection aria-labelledby={heading ? 'comparison-heading' : undefined}>
      <div className="wrap">
        {heading && <SectionIntro id="comparison-heading" heading={heading} centered />}
        <RowsMotion className={styles.panel}>
          <span className={styles.progress} data-motion="progress" aria-hidden="true" />
          <table className={styles.table}>
            <thead>
              <tr>
                {columns.map(column =>
                  // The corner above the row names has no words
                  column ? (
                    <th key={column} scope="col">
                      {column}
                    </th>
                  ) : (
                    <td key="corner" />
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {rows.map(row => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={i}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </RowsMotion>
      </div>
    </RevealSection>
  )
}
