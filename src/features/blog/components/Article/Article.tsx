import { ChevronDown } from 'lucide-react'
import { Button } from '@/shared/components/ui/Button'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import type { Post } from '@/shared/lib/content'
import { contact, contentsTitle } from '../../data/content'
import { readArticle } from '../../readArticle'
import { Contents } from '../Contents'
import styles from './Article.module.css'
import { ArticleLink, ArticleList } from './elements'
import { Sections } from './Sections'

/** The text of the article, with its table of contents beside it, or above it on small screens. */
export function Article({ post: { Content } }: { post: Post }) {
  // Called, not rendered, so the headings can be read from the result
  const { intro, sections } = readArticle(Content({ components: { a: ArticleLink, ul: ArticleList } }))
  // The questions open and close, so only their heading is in the table of contents
  const faq = sections.findIndex(({ text, level }) => level === 2 && text.startsWith('FAQ'))
  const headings = sections
    .filter(({ level }, i) => level === 2 || faq === -1 || i < faq)
    .map(({ id, text, level }) => ({ id, text, level }))

  return (
    <section className={styles.section} aria-label="Article">
      <div className={cx('wrap', styles.grid)}>
        <details className={styles.smallContents}>
          <summary>
            {contentsTitle}
            <ChevronDown size={20} strokeWidth={2} aria-hidden="true" />
          </summary>
          <nav aria-label={contentsTitle}>
            <Contents headings={headings} />
          </nav>
        </details>

        <article className={styles.text}>
          {intro}
          <Sections sections={sections} faq={faq} />
        </article>

        <aside className={styles.side}>
          <nav className={styles.contents} aria-labelledby="contents-heading">
            <p id="contents-heading" className={styles.sideTitle}>
              {contentsTitle}
            </p>
            <div className={styles.scroll} data-lenis-prevent>
              <Contents headings={headings} />
            </div>
          </nav>
          <div className={styles.contact}>
            <h2 className={styles.sideTitle}>{contact.heading}</h2>
            <Button href={pageHref(routes.contactUs)}>{contact.button}</Button>
          </div>
        </aside>
      </div>
    </section>
  )
}
