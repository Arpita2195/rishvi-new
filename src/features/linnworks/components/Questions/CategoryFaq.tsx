import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { Questions } from './Questions'
import { QuestionsMotion } from './QuestionsMotion'
import styles from './CategoryFaq.module.css'

interface Props {
  content: { kicker: string; heading: string }
  questions: { title: string; text: string }[]
  /** Said before every answer. */
  prefix?: string
  tinted?: boolean
}

export function CategoryFaq({ content, questions, prefix = 'Rishvi Ltd: ', tinted }: Props) {
  return (
    <RevealSection style={tinted ? { background: 'var(--light)' } : undefined} aria-labelledby="faq-heading">
      <div className="wrap">
        <SectionIntro id="faq-heading" kicker={content.kicker} heading={content.heading} centered />
        <QuestionsMotion>
          <Questions
            className={styles.list}
            items={questions.map(({ title, text }, i) => ({
              // Every question shows its number
              title: /^\d+\. /.test(title) ? title : `${i + 1}. ${title}`,
              content: <p>{prefix + text}</p>,
            }))}
          />
        </QuestionsMotion>
      </div>
    </RevealSection>
  )
}
