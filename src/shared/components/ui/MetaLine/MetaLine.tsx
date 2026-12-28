import type { ReactNode } from 'react'
import styles from './MetaLine.module.css'

/** Small facts under a page title, each a span with its icon. */
export function MetaLine({ children }: { children: ReactNode }) {
  return <p className={styles.details}>{children}</p>
}
