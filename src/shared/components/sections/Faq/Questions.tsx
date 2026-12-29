'use client'

import { useState } from 'react'
import { Accordion, type AccordionItem } from '@/shared/components/ui/Accordion'
import type { people } from '@/shared/components/ui/People'
import { AskScene } from './AskScene'
import styles from './Faq.module.css'

/** The questions, and the drawing that reacts when one is opened. */
export function Questions({ items, who }: { items: readonly AccordionItem[]; who: keyof typeof people }) {
  const [open, setOpen] = useState(0)
  const [answers, setAnswers] = useState(0)

  return (
    <>
      <div className={styles.scene} aria-hidden="true">
        <AskScene who={who} answers={answers} />
        <div className={styles.desk} />
      </div>
      <Accordion
        id="faq"
        className={styles.questions}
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
