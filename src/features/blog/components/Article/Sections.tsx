import { Children, isValidElement, type ReactNode } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { contentHref, ContentLink, ContentText } from '@/shared/components/ui/ContentLink'
import type { Block, ContentSection } from '@/shared/lib/content'
import { cx } from '@/shared/lib/cx'
import { Questions } from '../Questions'
import styles from './Article.module.css'

/** "Step 1: Set Up" and "1. Build" get a tile with the number. The full words stay for screen readers. */
function HeadingText({ title }: { title: ReactNode }) {
  const [first, ...others] = Children.toArray(title)
  const [, word, number, mark, rest] = (typeof first === 'string' && /^(Step )?(\d+)([.:]) (.*)$/.exec(first)) || []
  if (!number) return title
  return (
    <>
      <span className={styles.step}>
        {word}
        {number}
        <span className={styles.mark}>{mark}</span>
      </span>{' '}
      <span>
        {rest}
        {others}
      </span>
    </>
  )
}

/** The link of a paragraph that holds nothing else. It is shown as a button. */
function onlyLink({ type, props }: Block) {
  const [link, ...rest] = Children.toArray(props.children)
  return type === ContentText && !rest.length && isValidElement<{ href: string; children: string }>(link) && link.type === ContentLink
    ? link.props
    : undefined
}

/** The look of a part comes from what it is: the words of its heading, a number in it, or a button in the text. */
function lookOf({ text, level, blocks }: ContentSection) {
  if (text === 'Conclusion') return styles.conclusion
  if (text === 'A practical example') return styles.example
  if (blocks.some(onlyLink)) return styles.closing
  return cx(styles.part, level === 3 && /^\d/.test(text) && styles.numbered)
}

interface SectionsProps {
  sections: readonly ContentSection[]
  /** Position of the heading above the questions, or -1. The ### headings after it are the questions. */
  faq: number
}

export function Sections({ sections, faq }: SectionsProps) {
  // The questions end at the next ## heading, where the text goes on
  const next = sections.findIndex(({ level }, i) => i > faq && level === 2)
  const end = next === -1 ? sections.length : next
  const questions = faq === -1 ? [] : sections.slice(faq + 1, end)

  const parts = (list: readonly ContentSection[]) =>
    list.map(section => {
      const { id, title, level, blocks } = section
      const Tag = level === 2 ? 'h2' : 'h3'
      return (
        <div key={id} className={lookOf(section)}>
          <Tag id={id}>
            <HeadingText title={title} />
          </Tag>
          {blocks.map(block => {
            const link = onlyLink(block)
            if (!link) return block
            return (
              <p key={block.key}>
                <Button href={contentHref(link.href)}>{link.children}</Button>
              </p>
            )
          })}
        </div>
      )
    })

  return (
    <>
      {parts(faq === -1 ? sections : sections.slice(0, faq))}
      {faq !== -1 && (
        <div className={styles.part}>
          <h2 id={sections[faq].id}>{sections[faq].text}</h2>
          {sections[faq].blocks}
          <Questions items={questions.map(({ text, blocks }) => ({ title: text, content: blocks }))} />
        </div>
      )}
      {faq !== -1 && parts(sections.slice(end))}
    </>
  )
}
