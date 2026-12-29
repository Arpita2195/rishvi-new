import type { MDXContent } from 'mdx/types'
import type { ComponentPropsWithoutRef } from 'react'
import { ContentLink, ContentText } from '@/shared/components/ui/ContentLink'
import { readSections } from '@/shared/lib/content'
import { keepWhole } from '@/shared/lib/keepWhole'
import { cx } from '@/shared/lib/cx'
import styles from './LegalText.module.css'

/** A wide table scrolls sideways inside its frame on small screens. */
function Table({ children }: ComponentPropsWithoutRef<'table'>) {
  return (
    <div className={styles.table} data-motion="reveal" data-lenis-prevent-horizontal tabIndex={0}>
      <table>{children}</table>
    </div>
  )
}

function ListItem({ children }: ComponentPropsWithoutRef<'li'>) {
  return <li className="prose">{keepWhole(children)}</li>
}

/** The parts of an MDX file, read from its headings. */
export function readLegalText(Content: MDXContent) {
  // Called, not rendered, so the headings can be read from the result
  return readSections(Content({ components: { a: ContentLink, p: ContentText, li: ListItem, Table } }))
}

export function LegalText({ intro, sections }: ReturnType<typeof readLegalText>) {
  return (
    <article className={cx('prose', styles.text)}>
      {intro}
      {sections.map(({ id, text, level, blocks }) => {
        const Tag = level === 2 ? 'h2' : 'h3'
        return (
          <div key={id} className={styles.part}>
            <Tag id={id} data-motion="heading">
              {text}
            </Tag>
            {blocks}
          </div>
        )
      })}
    </article>
  )
}
