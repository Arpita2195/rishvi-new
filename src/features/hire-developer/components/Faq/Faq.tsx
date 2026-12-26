import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { faq, questions, type Question } from '../../data/content'
import styles from './Faq.module.css'
import { Questions } from './Questions'

function Answer({ text, link, after, points }: Question) {
  return (
    <>
      {text && (
        <p>
          {text}
          {link && <a href={pageHref(routes.contactUs)}>{link}</a>}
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
    <RevealSection className={styles.section} aria-labelledby="faq-heading">
      <div className={cx('wrap', styles.grid)}>
        <div className={styles.intro}>
          <SectionIntro id="faq-heading" kicker={faq.kicker} heading={faq.heading} lead={faq.lead} />
        </div>
        <Questions items={questions.map(item => ({ title: item.title, content: <Answer {...item} /> }))} />
      </div>
    </RevealSection>
  )
}
