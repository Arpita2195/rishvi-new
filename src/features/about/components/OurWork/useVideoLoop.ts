import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { gsap } from '@/shared/animation/gsap'
import { useReducedMotion } from '@/shared/animation/useReducedMotion'

/**
 * The row holds the videos this many times. It rests in the second copy, so there is always
 * a neighbour on both sides, and hops back by one whole copy unseen when it leaves it.
 */
export const COPIES = 4

const REST_MS = 2000
const SLIDE_SECONDS = 0.6

interface Options {
  count: number
  /** False while the visitor has paused it or a video is open. */
  autoplay: boolean
}

/** Moves a sideways scrolling row one slide at a time, by itself and without an end. */
export function useVideoLoop(trackRef: RefObject<HTMLUListElement | null>, { count, autoplay }: Options) {
  const reducedMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const targetRef = useRef(count)
  const moveRef = useRef<(by: number) => void>(() => {})
  const autoplayRef = useRef(autoplay)
  const restartRef = useRef<() => void>(() => {})

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const paused = { hover: false, focus: false, touch: false, offScreen: true }
    let slide: gsap.core.Tween | undefined
    let rest: ReturnType<typeof setTimeout> | undefined
    let settle: ReturnType<typeof setTimeout> | undefined

    // Measured without rounding, or the row would drift by a pixel after a few hops
    const step = () => {
      const [first, second] = Array.from(track.children, slideEl => slideEl.getBoundingClientRect().left)
      return second - first
    }

    /** Waits the full rest time, then goes on to the next video. */
    const restart = () => {
      clearTimeout(rest)
      if (reducedMotion || !autoplayRef.current || document.hidden) return
      if (Object.values(paused).some(Boolean)) return
      rest = setTimeout(() => move(1), REST_MS)
    }

    const stopSlide = () => {
      slide?.kill()
      slide = undefined
      track.style.scrollSnapType = ''
    }

    const move = (by: number) => {
      const size = step()
      let from = track.scrollLeft / size
      let to = targetRef.current + by

      // Same picture, one copy further along: nobody sees these hops
      const hop = (Math.floor(to / count) - 1) * count
      to -= hop
      from -= hop
      while (to - from > count) from += count
      while (from - to > count) from -= count
      targetRef.current = to

      clearTimeout(rest)
      stopSlide()
      if (reducedMotion) {
        track.scrollLeft = to * size
        return
      }
      track.style.scrollSnapType = 'none'
      track.scrollLeft = from * size
      slide = gsap.to(track, {
        scrollLeft: to * size,
        duration: SLIDE_SECONDS,
        ease: 'power2.inOut',
        onComplete: () => {
          stopSlide()
          restart()
        },
      })
    }

    const onScroll = () => {
      const nearest = Math.round(track.scrollLeft / step())
      setIndex(((nearest % count) + count) % count)
      if (slide) return
      // A swipe: wait until it has come to rest
      clearTimeout(rest)
      clearTimeout(settle)
      settle = setTimeout(() => {
        if (slide || paused.touch) return
        const size = step()
        const position = Math.round(track.scrollLeft / size)
        const hop = (Math.floor(position / count) - 1) * count
        targetRef.current = position - hop
        if (hop !== 0) track.scrollLeft = targetRef.current * size
        restart()
      }, 140)
    }

    const pause = (reason: keyof typeof paused, value: boolean) => {
      if (paused[reason] === value) return
      paused[reason] = value
      // A slide that is under way finishes and restarts the rest by itself
      if (!slide) restart()
      else clearTimeout(rest)
    }

    const listeners = new AbortController()
    const options = { signal: listeners.signal, passive: true }
    track.addEventListener('scroll', onScroll, options)
    track.addEventListener('pointerenter', e => e.pointerType === 'mouse' && pause('hover', true), options)
    track.addEventListener('pointerleave', () => pause('hover', false), options)
    track.addEventListener(
      'touchstart',
      () => {
        stopSlide()
        pause('touch', true)
      },
      options,
    )
    const endTouch = () => {
      pause('touch', false)
      onScroll()
    }
    track.addEventListener('touchend', endTouch, options)
    track.addEventListener('touchcancel', endTouch, options)
    track.addEventListener('wheel', e => Math.abs(e.deltaX) > Math.abs(e.deltaY) && stopSlide(), options)
    // Only keyboard focus: after a mouse click on an arrow the row should go on. Escape closes a
    // video, which mouse users press too.
    const carousel = track.parentElement!
    let byKeyboard = false
    document.addEventListener(
      'keydown',
      e => {
        if (e.key !== 'Escape') byKeyboard = true
      },
      options,
    )
    document.addEventListener('pointerdown', () => (byKeyboard = false), options)
    carousel.addEventListener('focusin', () => pause('focus', byKeyboard), options)
    carousel.addEventListener('focusout', () => pause('focus', false), options)
    document.addEventListener('visibilitychange', restart, options)

    const visibility = new IntersectionObserver(([entry]) => pause('offScreen', !entry.isIntersecting), {
      threshold: 0.35,
    })
    visibility.observe(track)

    // Pictures normally load once they are in view. Here that would show an empty card for a
    // moment as it slides in, so they all load when the row comes near.
    const nearby = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        track.querySelectorAll('img').forEach(img => (img.loading = 'eager'))
        nearby.disconnect()
      },
      { rootMargin: '800px 0px' },
    )
    nearby.observe(track)

    // Also runs once at the start, which puts the row on its second copy
    const resize = new ResizeObserver(() => {
      stopSlide()
      track.scrollLeft = targetRef.current * step()
      restart()
    })
    resize.observe(track)

    moveRef.current = move
    restartRef.current = restart
    return () => {
      listeners.abort()
      visibility.disconnect()
      nearby.disconnect()
      resize.disconnect()
      stopSlide()
      clearTimeout(rest)
      clearTimeout(settle)
    }
  }, [trackRef, count, reducedMotion])

  useEffect(() => {
    autoplayRef.current = autoplay
    restartRef.current()
  }, [autoplay])

  const move = useCallback((by: number) => moveRef.current(by), [])

  /** Goes to a video the short way round. */
  const goTo = useCallback(
    (video: number) => {
      const ahead = (((video - targetRef.current) % count) + count) % count
      moveRef.current(ahead > count / 2 ? ahead - count : ahead)
    },
    [count],
  )

  return { index, move, goTo, reducedMotion }
}
