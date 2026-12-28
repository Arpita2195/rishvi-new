import { Faq as FaqSection } from '@/shared/components/sections/Faq'
import { pageHref, routes } from '@/shared/config/routes'
import { faq, questions, type Question } from '../../data/content'
import styles from './Faq.module.css'

function Answer({ text, link, after, points }: Question) {
  return (
    <>
      {text && (
        <p>
          {text}
          {link && <a className={styles.link} href={pageHref(routes.contactUs)}>{link}</a>}
          {after}
        </p>
      )}
      {points && (
        <ul className={styles.points}>
          {points.map(point => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </>
  )
}

export function Faq() {
  return (
    <FaqSection
      intro={faq}
      who="noah"
      items={questions.map(item => ({ title: item.title, content: <Answer {...item} /> }))}
    />
  )
}
