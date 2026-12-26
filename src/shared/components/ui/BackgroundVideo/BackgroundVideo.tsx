'use client'

import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from 'react'
import { useReducedMotion } from '@/shared/animation/useReducedMotion'
import { cx } from '@/shared/lib/cx'
import styles from './BackgroundVideo.module.css'

interface BackgroundVideoProps extends ComponentPropsWithoutRef<'div'> {
  src: string
  /** Lighter file for phones. */
  smallSrc?: string
  poster: string
  videoClassName?: string
}

/** True when the visitor's browser asks sites to save data. */
function prefersLessData(): boolean {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } }
  return Boolean(connection?.saveData)
}

/** Lays a silent looping video over its poster (children). Loads near the viewport, plays only while visible. */
export function BackgroundVideo({
  src,
  smallSrc,
  poster,
  videoClassName,
  children,
  ...props
}: BackgroundVideoProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [inView, setInView] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const section = wrapperRef.current?.closest('section')
    if (!section || reducedMotion || prefersLessData()) return

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          loadObserver.disconnect()
        }
      },
      { rootMargin: '250px 0px' },
    )
    const playObserver = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.05,
    })

    loadObserver.observe(section)
    playObserver.observe(section)
    return () => {
      loadObserver.disconnect()
      playObserver.disconnect()
    }
  }, [reducedMotion])

  const showVideo = shouldLoad && !reducedMotion && !failed

  useEffect(() => {
    const video = videoRef.current
    if (!video || !showVideo) return
    if (inView) video.play().catch(() => {})
    else video.pause()
  }, [inView, showVideo])

  return (
    <div ref={wrapperRef} {...props}>
      {children}
      {showVideo && (
        <video
          ref={videoRef}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          aria-hidden="true"
          className={cx(styles.video, ready && styles.isReady, videoClassName)}
          onCanPlay={() => {
            setReady(true)
            if (inView) videoRef.current?.play().catch(() => {})
          }}
        >
          {smallSrc && <source src={smallSrc} type="video/mp4" media="(max-width: 768px)" />}
          <source src={src} type="video/mp4" onError={() => setFailed(true)} />
        </video>
      )}
    </div>
  )
}
