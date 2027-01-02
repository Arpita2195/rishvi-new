'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'

/** Opens what is inside from the middle outwards while it scrolls into view. */
export function Unveil({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      gsap.fromTo(
        root.current,
        { clipPath: 'inset(0% 30% 0% 30%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center 96%', scrub: true },
        },
      )
    })
  })

  return <div ref={root}>{children}</div>
}
