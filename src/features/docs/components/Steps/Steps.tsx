import type { ReactNode } from 'react'
import { StepPath } from '@/shared/components/ui/StepPath'
import { readItems } from '@/shared/lib/content'

/** A numbered list as a path from step to step. */
export function Steps({ children }: { children?: ReactNode }) {
  const steps = readItems(children).map(({ key, title, mark, text }) => ({
    key,
    title: title && (
      <>
        {title}
        {mark}
      </>
    ),
    content: text,
  }))
  return <StepPath steps={steps} layout="columns" />
}
