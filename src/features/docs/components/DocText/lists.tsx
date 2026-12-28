import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { keepWhole } from '@/shared/lib/keepWhole'
import { readItems, type Item } from '@/shared/lib/content'
import styles from './DocText.module.css'

function Title({ item: { title, mark } }: { item: Item }) {
  return (
    <h3 className={styles.title}>
      {keepWhole(title)}
      {mark && <span className={styles.mark}>{mark}</span>}
    </h3>
  )
}

/** Points with a title become the fields of one table; plain points stay a simple list. */
export function PointList({ children }: { children?: ReactNode }) {
  const items = readItems(children)
  if (!items.every(({ title }) => title)) {
    return (
      <ul className={styles.plain}>
        {items.map(({ key, title, mark, text }) => (
          <li key={key}>
            {title && <strong>{title}</strong>}
            {mark} {keepWhole(text)}
          </li>
        ))}
      </ul>
    )
  }
  return (
    <ul className={styles.features} data-motion="reveal">
      {items.map(item => (
        <li key={item.key}>
          <Title item={item} />
          <p>{keepWhole(item.text)}</p>
        </li>
      ))}
    </ul>
  )
}

/** The benefits, all in one panel with check marks. */
export function BenefitList({ children }: { children?: ReactNode }) {
  return (
    <ul className={styles.benefits} data-motion="reveal">
      {readItems(children).map(item => (
        <li key={item.key}>
          <span className={styles.tick} aria-hidden="true">
            <Check size={16} strokeWidth={3} />
          </span>
          <div>
            {item.title && <Title item={item} />}
            <p>{keepWhole(item.text)}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
