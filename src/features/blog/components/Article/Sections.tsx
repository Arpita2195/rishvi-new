import type { ContentSection } from '@/shared/lib/content'
import { Questions } from '../Questions'
import styles from './Article.module.css'

/** "Step 1: Set Up" and "1. Build" get a tile with the number. The full words stay for screen readers. */
function HeadingText({ text }: { text: string }) {
  const [, word, number, mark, rest] = /^(Step )?(\d+)([.:]) (.*)$/.exec(text) ?? []
  if (!number) return text
  return (
    <>
      <span className={styles.step}>
        {word}
        {number}
        <span className={styles.mark}>{mark}</span>
      </span>{' '}
      <span>{rest}</span>
    </>
  )
}

interface SectionsProps {
  sections: readonly ContentSection[]
  /** Position of the heading above the questions, or -1. Everything after it is a question. */
  faq: number
}

export function Sections({ sections, faq }: SectionsProps) {
  const text = faq === -1 ? sections : sections.slice(0, faq)
  const questions = faq === -1 ? [] : sections.slice(faq + 1)

  return (
    <>
      {text.map(({ id, text, level, blocks }) => {
        const Tag = level === 2 ? 'h2' : 'h3'
        return (
          <div key={id} className={text === 'Conclusion' ? styles.conclusion : styles.part}>
            <Tag id={id}>
              <HeadingText text={text} />
            </Tag>
            {blocks}
          </div>
        )
      })}
      {faq !== -1 && (
        <div className={styles.part}>
          <h2 id={sections[faq].id}>{sections[faq].text}</h2>
          {sections[faq].blocks}
          <Questions items={questions.map(({ text, blocks }) => ({ title: text, content: blocks }))} />
        </div>
      )}
    </>
  )
}
