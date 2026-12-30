'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useReducedMotion } from '@/shared/animation/useReducedMotion'

/**
 * For tabs or a shelf that go on by themselves while they are on the screen, until a visitor chooses one.
 * `next` is called when the time of a tab is over (the end of its CSS animation).
 */
export function useTurns(count: number) {
  const root = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const [active, setActive] = useState(0)
  const [chosen, setChosen] = useState(false)
  const [seen, setSeen] = useState(false)
  const still = useReducedMotion()

  useEffect(() => {
    if (!root.current) return
    const observer = new IntersectionObserver(([entry]) => setSeen(Boolean(entry?.isIntersecting)), { threshold: 0.35 })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [])

  const choose = (index: number) => {
    setChosen(true)
    setActive(index)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const last = count - 1
    const after = active === last ? 0 : active + 1
    const before = active === 0 ? last : active - 1
    const to = { ArrowDown: after, ArrowRight: after, ArrowUp: before, ArrowLeft: before, Home: 0, End: last }[event.key]
    if (to === undefined) return
    event.preventDefault()
    choose(to)
    tabs.current[to]?.focus()
  }

  return {
    root,
    active,
    /** On the screen now. */
    seen,
    plays: seen && !chosen && !still,
    next: () => setActive((active + 1) % count),
    /** Shows the one at this place and stops the turns. */
    choose,
    onKeyDown,
    /** What the tab at this place needs. */
    tab: (index: number) => ({
      ref: (el: HTMLButtonElement | null) => {
        tabs.current[index] = el
      },
      type: 'button' as const,
      role: 'tab',
      'aria-selected': index === active,
      tabIndex: index === active ? 0 : -1,
      onClick: () => choose(index),
    }),
  }
}
