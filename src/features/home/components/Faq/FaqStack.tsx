'use client'

import { ChevronDown } from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import { ScrollTrigger } from '@/shared/animation/gsap'
import { cx } from '@/shared/lib/cx'
import { faqs } from '../../data/faqs'
import styles from './Faq.module.css'

const CARD_THEMES = [
  { bg: '#B88AE8', tag: '01' },
  { bg: '#D99BCB', tag: '02' },
  { bg: '#91A5EE', tag: '03' },
]

/** The question cards. They stack with CSS position: sticky and open or close on click. */
export function FaqStack() {
  const [openMap, setOpenMap] = useState(() => faqs.map(() => true))

  const toggleCard = (idx: number) => {
    setOpenMap(prev => prev.map((v, i) => (i === idx ? !v : v)))
    // The page height changed, so re-measure the scroll animations below
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }

  return (
    <div className={styles.stack}>
      {faqs.map(({ question, answer }, idx) => {
        const theme = CARD_THEMES[idx % CARD_THEMES.length]
        const isOpen = openMap[idx]
        const answerId = `faq-answer-${idx}`

        return (
          <div
            className={styles.cardSlot}
            key={question}
            style={{ '--faq-i': idx } as CSSProperties}
            data-motion="slot"
          >
            <article
              className={cx(styles.card, isOpen && styles.isOpen)}
              style={{ '--card-bg': theme.bg } as CSSProperties}
              data-motion="card"
            >
              <div className={styles.cardTop}>
                <span className={styles.badge} aria-hidden="true">
                  FAQ {theme.tag}
                </span>
                <button
                  type="button"
                  className={styles.toggle}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  aria-label={isOpen ? 'Collapse answer' : 'Expand answer'}
                  onClick={() => toggleCard(idx)}
                >
                  <ChevronDown className={styles.toggleIcon} size={20} strokeWidth={2.2} aria-hidden="true" />
                </button>
              </div>

              <h3 className={styles.question}>
                <button
                  type="button"
                  className={styles.questionBtn}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => toggleCard(idx)}
                >
                  {question}
                </button>
              </h3>

              <div id={answerId} className={styles.answerWrap} hidden={!isOpen}>
                <p className={styles.answer}>{answer}</p>
              </div>
            </article>
          </div>
        )
      })}
    </div>
  )
}
