import { Check } from 'lucide-react'
import type { TextItem } from '@/shared/types/content'
import styles from './CheckList.module.css'

export function CheckList({ items }: { items: TextItem[] }) {
  return (
    <ul className={styles.list}>
      {items.map(({ title, text }, i) => (
        <li className={styles.item} key={title} data-motion="reveal" data-delay={i * 0.08}>
          <span className={styles.tick} data-motion="step" aria-hidden="true">
            <Check size={20} strokeWidth={2.6} />
          </span>
          <div>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.text}>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
