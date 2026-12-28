import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './FoldBox.module.css'

interface FoldBoxProps {
  title: string
  className?: string
  children: ReactNode
}

/** A closed box that opens under its title, for lists of links on small screens. */
export function FoldBox({ title, className, children }: FoldBoxProps) {
  return (
    <details className={cx(styles.box, className)}>
      <summary>
        {title}
        <ChevronDown size={20} strokeWidth={2} aria-hidden="true" />
      </summary>
      <nav aria-label={title}>{children}</nav>
    </details>
  )
}
