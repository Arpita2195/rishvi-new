import type { ComponentProps } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { ContentLink, ContentText } from '@/shared/components/ui/ContentLink'
import { CornerModel } from '@/shared/components/ui/CornerModel'
import { Contents } from '@/shared/components/ui/Contents'
import { FoldBox } from '@/shared/components/ui/FoldBox'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { readSections, type Post } from '@/shared/lib/content'
import { contact, contentsTitle } from '../../data/content'
import { Video } from '../Video'
import styles from './Article.module.css'
import { ArticleList, ArticleSteps } from './elements'
import { Sections } from './Sections'

/** The corner model with space around it. */
const Model = (props: ComponentProps<typeof CornerModel>) => (
  <div className={styles.model}>
    <CornerModel {...props} />
  </div>
)

/** The text of the article, with its table of contents beside it, or above it on small screens. */
export function Article({ post: { Content } }: { post: Post }) {
  // Called, not rendered, so the headings can be read from the result
  const { intro, sections } = readSections(
    Content({ components: { a: ContentLink, p: ContentText, ul: ArticleList, ol: ArticleSteps, CornerModel: Model, Video } }),
  )
  // The questions open and close, so only their heading is in the table of contents
  const faq = sections.findIndex(({ text, level }) => level === 2 && /FAQ|asked questions/i.test(text))
  const headings = sections
    .filter(({ level }, i) => level === 2 || faq === -1 || i < faq || sections.slice(faq + 1, i).some(part => part.level === 2))
    .map(({ id, text, level }) => ({ id, text, level }))
  // Some older articles are one text without headings
  const hasContents = headings.length > 0

  return (
    <section className={styles.section} aria-label="Article">
      <div className={cx('wrap', styles.grid)}>
        {hasContents && (
          <FoldBox className={styles.smallContents} title={contentsTitle}>
            <Contents headings={headings} />
          </FoldBox>
        )}

        <article className={styles.text}>
          {intro}
          <Sections sections={sections} faq={faq} />
        </article>

        <aside className={styles.side}>
          {hasContents && (
            <nav className={styles.contents} aria-labelledby="contents-heading">
              <p id="contents-heading" className={styles.sideTitle}>
                {contentsTitle}
              </p>
              <div className={styles.scroll} data-lenis-prevent>
                <Contents headings={headings} />
              </div>
            </nav>
          )}
          <div className={styles.contact}>
            <h2 className={styles.sideTitle}>{contact.heading}</h2>
            <Button href={pageHref(routes.contactUs)}>{contact.button}</Button>
          </div>
        </aside>
      </div>
    </section>
  )
}
