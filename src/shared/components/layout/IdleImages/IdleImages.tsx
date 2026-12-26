'use client'

import { useEffect } from 'react'
import { prefersLessData } from '@/shared/lib/prefersLessData'

/** Loads the page's lazy images once the page itself is ready, so they are there before they are seen. */
export function IdleImages() {
  useEffect(() => {
    if (prefersLessData()) return
    let timer: ReturnType<typeof setTimeout> | undefined

    const loadNext = () => {
      const image = document.querySelector<HTMLImageElement>('img[loading="lazy"]')
      if (!image) return
      image.loading = 'eager'
      timer = setTimeout(loadNext, 60)
    }
    const start = () => {
      timer = setTimeout(loadNext, 800)
    }

    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('load', start)
    }
  }, [])

  return null
}
