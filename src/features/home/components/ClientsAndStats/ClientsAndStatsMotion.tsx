'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { introReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function ClientsAndStatsMotion({ children, ...props }: ComponentPropsWithoutRef<'div'>) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { one } = motionTargets(root)

    gsap.matchMedia().add(media.motion, () => introReveal(one('intro')))
  })

  return (
    <div ref={root} {...props}>
      {children}
    </div>
  )
}
