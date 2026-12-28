import type { Doc } from '@/shared/lib/content'
import styles from './DocNav.module.css'

/** The pages of one category. The open one is marked. */
export function DocNav({ pages, current }: { pages: readonly Doc[]; current: string }) {
  return (
    <ul className={styles.list}>
      {pages.map(({ slug, title, href }) => (
        <li key={slug}>
          <a className={styles.link} href={href} aria-current={slug === current ? 'page' : undefined}>
            {title}
          </a>
        </li>
      ))}
    </ul>
  )
}
