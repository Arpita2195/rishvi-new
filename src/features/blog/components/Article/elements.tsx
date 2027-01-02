import { Check, Clock, PoundSterling, ShieldAlert, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { StepPath } from '@/shared/components/ui/StepPath'
import { cx } from '@/shared/lib/cx'
import { readItems, textOf, type Item } from '@/shared/lib/content'
import { keepWhole } from '@/shared/lib/keepWhole'
import styles from './Article.module.css'

/** Up to this many letters the points of a list fit side by side. */
const SHORT = 42

/** Up to this many letters a text of a row needs little room. */
const BRIEF = 26

/** Many articles say what a problem costs under these three titles. */
const icons: Partial<Record<string, LucideIcon>> = { 'Time:': Clock, 'Cost:': PoundSterling, 'Risk:': ShieldAlert }

const lettersOf = ({ title, mark, text }: Item) => textOf([title, mark, ...text]).trim().length

/** Points that all start with bold words are the rows of one frame; others get a check mark. */
export function ArticleList({ children }: { children?: ReactNode }) {
  const items = readItems(children)

  if (items.every(({ title }) => title)) {
    // Long names beside a date or a word or two get the larger half
    const brief = items.every(({ text }) => textOf(text).trim().length <= BRIEF) && items.some(({ title }) => textOf(title).length > BRIEF)
    return (
      <ul className={cx(styles.rows, brief && styles.brief)}>
        {items.map(({ key, title, mark, text }) => {
          const Icon = icons[textOf(title)]
          return (
            <li key={key} className={Icon && styles.withIcon}>
              <strong>
                {Icon && (
                  <span className={styles.icon} aria-hidden="true">
                    <Icon size={18} strokeWidth={2.2} />
                  </span>
                )}
                {keepWhole(title)}
                {mark}
              </strong>{' '}
              <span>{keepWhole(text)}</span>
            </li>
          )
        })}
      </ul>
    )
  }

  const short = items.length > 2 && items.every(item => lettersOf(item) <= SHORT)
  return (
    <ul className={cx(styles.points, short && styles.pairs)}>
      {items.map(({ key, title, mark, text }) => (
        <li key={key}>
          <span className={styles.tick} aria-hidden="true">
            <Check size={14} strokeWidth={3} />
          </span>
          <span>
            {title && <strong>{title}</strong>}
            {mark} {keepWhole(text)}
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Steps that all start with bold words are a path from step to step; others a numbered list. */
export function ArticleSteps({ children, start = 1 }: { children?: ReactNode; start?: number }) {
  const items = readItems(children)
  // A list that goes on from an earlier one keeps its numbers, which the path cannot show
  if (start !== 1 || !items.every(({ title }) => title)) {
    return (
      <ol className={styles.numbers} start={start} style={{ counterReset: `step ${start - 1}` }}>
        {children}
      </ol>
    )
  }

  const steps = items.map(({ key, title, mark, text }) => ({
    key,
    title: (
      <>
        {title}
        {mark}
      </>
    ),
    content: keepWhole(text),
  }))
  return (
    <div className={styles.path}>
      <StepPath steps={steps} />
    </div>
  )
}
