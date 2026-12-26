'use client'

import { useState } from 'react'
import { Accordion, type AccordionItem } from '@/shared/components/ui/Accordion'
import { AskScene } from './AskScene'
import styles from './Faq.module.css'

/** The questions, and the drawing that reacts when one is opened. */
export function Questions({ items }: { items: readonly AccordionItem[] }) {
  const [open, setOpen] = useState(0)
  const [answers, setAnswers] = useState(0)

  return (
    <>
      <div className={styles.scene} aria-hidden="true">
        <AskScene answers={answers} />
      </div>
      <Accordion
        id="faq"
        className={styles.questions}
        contentClassName={styles.answer}
        items={items}
        open={open}
        onOpen={item => {
          setOpen(item)
          if (item !== open) setAnswers(count => count + 1)
        }}
      />
    </>
  )
}
