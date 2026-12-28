import { Faq as FaqSection } from '@/shared/components/sections/Faq'
import { keepWhole } from '@/shared/lib/keepWhole'
import { faq, questions } from '../../data/content'

export function Faq() {
  return (
    <FaqSection
      intro={faq}
      who="maya"
      items={questions.map(({ question, answer }) => ({ title: question, content: <p>{keepWhole(answer)}</p> }))}
    />
  )
}
