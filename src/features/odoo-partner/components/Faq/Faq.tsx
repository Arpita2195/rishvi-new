import { Faq as FaqSection } from '@/shared/components/sections/Faq'
import { faq, questions } from '../../data/content'

export function Faq() {
  return (
    <FaqSection
      intro={faq}
      who="maya"
      items={questions.map(({ question, answer }) => ({ title: question, content: <p>{answer}</p> }))}
    />
  )
}
