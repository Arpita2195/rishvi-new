import { priorities, priorityColumns as columns } from '../../data/content'
import styles from './Priorities.module.css'
import { PrioritiesMotion } from './PrioritiesMotion'

/**
 * The table of priorities. On phones its rows are cards; the roles keep it a table for screen readers there.
 * The bars only show that P1 comes first; they do not measure time.
 */
export function Priorities() {
  return (
    <PrioritiesMotion className={styles.frame}>
      <table className={styles.table} role="table" aria-labelledby="support-heading">
        <thead role="rowgroup">
          <tr role="row">
            {Object.values(columns).map(column => (
              <th key={column} role="columnheader" scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {priorities.map(({ code, name, meaning, example, response }) => (
            <tr key={code} role="row" data-code={code}>
              <th role="rowheader" scope="row" className={styles.priority}>
                <span className={styles.code}>{code}</span>
                <span className={styles.comma}>, </span>
                {name}
              </th>
              <td role="cell" className={styles.meaning} data-label={columns.meaning}>
                {meaning}
              </td>
              <td role="cell" className={styles.example} data-label={columns.example}>
                {example}
              </td>
              <td role="cell" className={styles.response} data-label={columns.response}>
                <strong>{response}</strong>
                <span className={styles.bar} aria-hidden="true">
                  <span data-motion="bar" />
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </PrioritiesMotion>
  )
}
