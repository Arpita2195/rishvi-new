import type { RefObject } from 'react'

/**
 * Finds the elements a motion component animates by their data-motion name.
 * CSS Modules rename classes, so never select animated elements by class.
 */
export function motionTargets(root: RefObject<HTMLElement | null>) {
  const all = (name: string): HTMLElement[] =>
    Array.from(root.current?.querySelectorAll<HTMLElement>(`[data-motion="${name}"]`) ?? [])

  const one = (name: string): HTMLElement => {
    const el = all(name)[0]
    if (!el) throw new Error(`Missing data-motion="${name}"`)
    return el
  }

  return { all, one }
}
