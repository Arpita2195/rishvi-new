import type { ReactNode } from 'react'
import type { ActName } from './acts'

interface Props {
  does: ActName
  /** The second of the story in which it happens. */
  at: number
  /** For `during`, and for how long a part stays lifted. */
  until?: number
  /** Where a part that moves comes from. */
  x?: number
  y?: number
  /** How small a part that grows is before. */
  from?: number
  children: ReactNode
}

/** One thing that happens in a StoryDrawing. What is inside it is drawn as it is at the end of the story. */
export function Act({ does, at, until, x, y, from, children }: Props) {
  return (
    <g data-act={does} data-at={at} data-until={until} data-x={x} data-y={y} data-from={from} opacity={does === 'during' ? 0 : undefined}>
      {children}
    </g>
  )
}
