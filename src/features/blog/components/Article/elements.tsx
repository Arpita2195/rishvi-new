import { Check } from 'lucide-react'
import { Children, isValidElement, type ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import { textOf } from '@/shared/lib/content'
import { keepWhole } from '@/shared/lib/keepWhole'
import styles from './Article.module.css'

/** Up to this many letters the points of a list fit side by side. */
const SHORT = 42

export function ArticleList({ children }: { children?: ReactNode }) {
  const items = Children.toArray(children).filter(item => isValidElement<{ children?: ReactNode }>(item))
  const short = items.length > 2 && items.every(item => textOf(item).trim().length <= SHORT)
  return (
    <ul className={cx(styles.points, short && styles.pairs)}>
      {items.map(item => (
        <li key={item.key}>
          <span className={styles.tick} aria-hidden="true">
            <Check size={14} strokeWidth={3} />
          </span>
          <span>{keepWhole(item.props.children)}</span>
        </li>
      ))}
    </ul>
  )
}
