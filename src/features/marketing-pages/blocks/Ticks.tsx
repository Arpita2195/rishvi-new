import { Check } from 'lucide-react'
import { cx } from '@/shared/lib/cx'
import { RichText } from './RichText'
import styles from './Ticks.module.css'

/** Short points with a tick. */
export function Ticks({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cx(styles.list, className)} data-motion="reveal">
      {items.map(item => (
        <li key={item}>
          <span className={styles.tick} aria-hidden="true">
            <Check size={14} strokeWidth={3} />
          </span>
          <span>
            <RichText>{item}</RichText>
          </span>
        </li>
      ))}
    </ul>
  )
}
