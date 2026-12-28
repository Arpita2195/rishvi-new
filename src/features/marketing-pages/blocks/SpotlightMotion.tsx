'use client'

import { useRef, type ReactNode } from 'react'
import { usePoints } from '@/shared/animation/usePoints'

/** Builds the drawing with the scroll and lights up the point that belongs to each part. */
export function SpotlightMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  usePoints(root)

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
