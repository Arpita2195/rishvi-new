import { Check } from 'lucide-react'
import { Children, isValidElement, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { linkHref, type RoutePath } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { textOf } from '../../readArticle'
import styles from './Article.module.css'

/** Up to this many letters the points of a list fit side by side. */
const SHORT = 42

/** Our own pages are written as /contact-us/ in the file, other websites with https:// */
export function ArticleLink({ href = '', children }: ComponentPropsWithoutRef<'a'>) {
  const address = href.startsWith('#') ? href : linkHref(href as RoutePath | `https://${string}`)
  return (
    <a href={address} {...externalLinkProps(address)}>
      {children}
    </a>
  )
}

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
          <span>{item.props.children}</span>
        </li>
      ))}
    </ul>
  )
}
