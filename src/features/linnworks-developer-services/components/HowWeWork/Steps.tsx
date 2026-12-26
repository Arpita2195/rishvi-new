'use client'

import { ChevronDown } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'
import { cx } from '@/shared/lib/cx'
import type { TextItem } from '@/shared/types/content'
import styles from './Steps.module.css'

interface StepsProps {
  /** Titles start with their number, like "1. Consultation". */
  steps: readonly TextItem[]
  /** One drawing per step. */
  drawings: readonly ReactNode[]
}

/** How a part of a drawing looks before it is built, by its data-build name. */
const unbuilt: Record<string, gsap.TweenVars> = {
  fade: { autoAlpha: 0 },
  pop: { autoAlpha: 0, scale: 0.7, transformOrigin: '50% 50%' },
  draw: { strokeDasharray: '1 2', strokeDashoffset: 1 },
  growX: { scaleX: 0, transformOrigin: '0% 50%' },
}

/** data-build="slide" comes from data-from="x,y"; data-solid keeps it visible on the way. */
function startOf({ dataset }: SVGElement): gsap.TweenVars {
  if (dataset.build !== 'slide') return unbuilt[dataset.build ?? 'fade']
  const [x, y] = (dataset.from ?? '0,0').split(',').map(Number)
  return { x, y, autoAlpha: dataset.solid === undefined ? 0 : 1 }
}

/** The steps as an accordion with one step open, and a panel that shows the drawing of that step. */
export function Steps({ steps, drawings }: StepsProps) {
  const [open, setOpen] = useState(0)
  const panel = useRef<HTMLDivElement>(null)
  /** The first drawing waits until it scrolls into view; the others are built as soon as their step opens. */
  const waits = useRef(true)

  useGSAP(
    () => {
      const parts = motionTargets(panel).all('drawing')[open].querySelectorAll<SVGElement>('[data-build]')

      gsap.matchMedia().add(media.motion, () => {
        const timeline = gsap.timeline({
          defaults: { ease: 'power2.out', duration: 0.3 },
          scrollTrigger: waits.current ? { trigger: panel.current, start: 'top 70%', once: true } : undefined,
        })
        parts.forEach((part, i) => {
          // data-long: grows during the whole build
          const long = part.dataset.long !== undefined
          timeline.from(
            part,
            { ...startOf(part), ...(long && { duration: 0.65, ease: 'none' }) },
            long ? 0 : (0.4 * i) / parts.length,
          )
        })
      })
    },
    { dependencies: [open], revertOnUpdate: true },
  )

  const show = (step: number) => {
    waits.current = false
    setOpen(step)
  }

  return (
    <>
      <div ref={panel} className={styles.panel} aria-hidden="true">
        {drawings.map((drawing, i) => (
          <div key={steps[i].title} className={cx(styles.drawing, i === open && styles.shown)} data-motion="drawing">
            {drawing}
          </div>
        ))}
      </div>

      <div className={styles.steps}>
        {steps.map(({ title, text }, i) => {
          const [number, name] = title.split('. ')
          const isOpen = i === open
          return (
            <div key={title} className={cx(styles.step, isOpen && styles.open)}>
              <h3>
                <button
                  type="button"
                  id={`work-step-${number}`}
                  className={styles.button}
                  aria-expanded={isOpen}
                  aria-controls={`work-text-${number}`}
                  // One step is always open, so the open one cannot be closed
                  aria-disabled={isOpen || undefined}
                  onClick={() => show(i)}
                >
                  <span className={styles.number}>
                    {number}
                    <span className={styles.dot}>.</span>
                  </span>{' '}
                  {name}
                  <ChevronDown className={styles.arrow} size={20} strokeWidth={2} aria-hidden="true" />
                </button>
              </h3>
              <div id={`work-text-${number}`} className={styles.text}>
                <p>
                  <span>{text}</span>
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
