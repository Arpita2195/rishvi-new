'use client'

import { useRef, useState, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'
import { Accordion } from '@/shared/components/ui/Accordion'
import { cx } from '@/shared/lib/cx'
import type { TextItem } from '@/shared/types/content'
import { keepWhole } from '@/shared/lib/keepWhole'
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
  draw: { strokeDashoffset: 1.01 },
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
          scrollTrigger: waits.current ? { trigger: panel.current, start: 'top 90%', once: true } : undefined,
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

      <Accordion
        id="work-step"
        className={styles.steps}
        contentClassName={styles.text}
        items={steps.map(({ title, text }) => ({ title, content: <p>{keepWhole(text)}</p> }))}
        open={open}
        onOpen={show}
      />
    </>
  )
}
