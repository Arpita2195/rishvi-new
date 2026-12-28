'use client'

import { useState } from 'react'
import { Accordion, type AccordionItem } from '@/shared/components/ui/Accordion'

export function Questions({ items, className }: { items: readonly AccordionItem[]; className?: string }) {
  const [open, setOpen] = useState(0)

  return <Accordion id="faq" className={className} items={items} open={open} onOpen={setOpen} />
}
