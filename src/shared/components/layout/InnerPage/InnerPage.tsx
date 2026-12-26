import type { ReactNode } from 'react'
import styles from './InnerPage.module.css'

/** Wraps the sections of every page except the homepage and sets the space between them. */
export function InnerPage({ children }: { children: ReactNode }) {
  return <div className={styles.page}>{children}</div>
}
