'use client'

import { useState } from 'react'
import { Accordion, type AccordionItem } from '@/shared/components/ui/Accordion'
import styles from './Questions.module.css'

/** The questions at the end of an article. */
export function Questions({ items }: { items: readonly AccordionItem[] }) {
  const [open, setOpen] = useState(0)
  return <Accordion id="faq" items={items} open={open} onOpen={setOpen} contentClassName={styles.answer} />
}
