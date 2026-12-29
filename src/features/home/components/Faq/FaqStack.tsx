'use client'

import { ChevronDown } from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import { ScrollTrigger } from '@/shared/animation/gsap'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import { faqs } from '../../data/faqs'
import styles from './Faq.module.css'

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
        const isOpen = openMap[idx]
        const answerId = `faq-answer-${idx}`

        return (
          <div
            className={styles.cardSlot}
            key={question}
            style={{ '--faq-i': idx } as CSSProperties}
            data-motion="slot"
          >
            <article className={cx(styles.card, isOpen && styles.isOpen)} data-motion="card">
              <div className={styles.cardTop}>
                <span className={styles.badge} aria-hidden="true">
                  FAQ {String(idx + 1).padStart(2, '0')}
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
                <p className={cx('prose', styles.answer)}>{keepWhole(answer)}</p>
              </div>
            </article>
          </div>
        )
      })}
    </div>
  )
}
