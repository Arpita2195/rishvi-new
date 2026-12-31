'use client'

import { useEffect, useRef } from 'react'

/** On small screens the contact buttons wait until this section is above the bottom corners (ContactCorner.module.css). */
export function FreeCorners() {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const section = ref.current?.closest('section')
    if (!section) return
    const corners = new IntersectionObserver(
      ([entry]) => section.toggleAttribute('data-fills-corners', entry?.isIntersecting),
      { rootMargin: '-88% 0px 0px' },
    )
    corners.observe(section)
    return () => corners.disconnect()
  }, [])

  return <span ref={ref} hidden />
}
