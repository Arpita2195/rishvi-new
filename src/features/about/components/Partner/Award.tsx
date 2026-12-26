'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { cx } from '@/shared/lib/cx'
import styles from './Partner.module.css'

const MAX_TILT = 7

interface Props {
  /** Sets the size of the award and the shape its shine is cut to. */
  shape: string | undefined
  children: ReactNode
}

/** A tile with an award that leans gently towards the mouse and settles again when it leaves. */
export function Award({ shape, children }: Props) {
  const tile = useRef<HTMLDivElement>(null)
  const award = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(`${media.motion} and ${media.finePointer}`, () => {
      const area = tile.current!
      const listeners = new AbortController()
      const { signal } = listeners

      gsap.set(award.current, { transformPerspective: 900 })
      const settle = { duration: 0.5, ease: 'power3' }
      const tiltX = gsap.quickTo(award.current, 'rotationX', settle)
      const tiltY = gsap.quickTo(award.current, 'rotationY', settle)
      const growX = gsap.quickTo(award.current, 'scaleX', settle)
      const growY = gsap.quickTo(award.current, 'scaleY', settle)

      area.addEventListener(
        'pointermove',
        event => {
          const box = area.getBoundingClientRect()
          // -1 to 1 from one side of the tile to the other
          const across = ((event.clientX - box.left) / box.width) * 2 - 1
          const down = ((event.clientY - box.top) / box.height) * 2 - 1
          tiltX(-down * MAX_TILT)
          tiltY(across * MAX_TILT)
          growX(1.04)
          growY(1.04)
        },
        { signal },
      )
      area.addEventListener(
        'pointerleave',
        () => {
          tiltX(0)
          tiltY(0)
          growX(1)
          growY(1)
        },
        { signal },
      )

      return () => listeners.abort()
    })
  })

  return (
    <div ref={tile} className={styles.tile}>
      <div ref={award} className={cx(styles.award, shape)}>
        {children}
        <span className={styles.shine} aria-hidden="true" />
      </div>
    </div>
  )
}
