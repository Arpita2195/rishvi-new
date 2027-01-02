'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

/** The part of the film (0 to 1) at which each value has appeared. */
const STEP_AT = [0.2, 0.42, 0.72]

interface Props {
  className?: string
  children: ReactNode
}

/** Scrolling moves the film forwards and backwards, and marks the matching list items (data-motion="step"). */
export function ValuesStoryMotion({ className, children }: Props) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(media.motion, () => {
        const { all, one } = motionTargets(root)
        const story = one('story')
        const film = one('film') as HTMLVideoElement
        const steps = all('step')
        const position = { value: 0 }

        const targetTime = () => {
          if (!Number.isFinite(film.duration) || film.duration <= 0) return 0
          const endTime = Math.max(0, film.duration - 0.03)
          return Math.min(endTime, Math.max(0, position.value * endTime))
        }

        const updateSteps = () => {
          const done = position.value >= 0.995
          steps.forEach((step, i) => step.toggleAttribute('data-active', done || position.value >= (STEP_AT[i] ?? 1)))
        }

        const showFrame = () => {
          // A new seek waits for the last one, so fast scrolling cannot pile them up.
          if (film.readyState < HTMLMediaElement.HAVE_METADATA || film.seeking) return
          const time = targetTime()
          if (Math.abs(film.currentTime - time) > 0.02) {
            film.currentTime = time
          } else if (film.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
            film.toggleAttribute('data-ready', true)
          }
        }

        const onSeeked = () => {
          film.toggleAttribute('data-ready', true)
          showFrame()
        }

        const onLoaded = () => {
          // iPhones draw no frames until a video has played once.
          film
            .play()
            .then(() => film.pause())
            .catch(() => undefined)
            .finally(() => {
              // Seek directly to the current scroll position instead of resetting to frame 0.
              const time = targetTime()
              if (Math.abs(film.currentTime - time) > 0.02) {
                film.currentTime = time
              } else {
                film.currentTime = time || 0.001
              }
              if (film.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
                film.toggleAttribute('data-ready', true)
              }
            })
        }

        film.addEventListener('seeked', onSeeked)
        film.addEventListener('loadeddata', onLoaded, { once: true })

        // The film is only downloaded when the visitor comes near it.
        const loadFilm = () => {
          if (film.getAttribute('src')) return
          const small = story.clientWidth * window.devicePixelRatio <= 800 || window.innerWidth <= 600
          film.src = (small ? film.dataset.srcSmall : film.dataset.src) ?? ''
          film.preload = 'auto'
          film.load()
        }

        ScrollTrigger.create({
          trigger: story,
          start: 'top bottom+=1200',
          once: true,
          onEnter: loadFilm,
        })

        // Finish while Values is comfortably in view, and never past the bottom of the page.
        gsap.to(position, {
          value: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: story,
            start: 'top 92%',
            end: (self) => {
              const naturalEnd = (self.start ?? 0) + story.offsetHeight * 0.9 + window.innerHeight * 0.34
              const maxEnd = Math.max((self.start ?? 0) + 1, ScrollTrigger.maxScroll(window) - 4)
              return Math.min(naturalEnd, maxEnd)
            },
            scrub: 0.2,
            invalidateOnRefresh: true,
            onEnter: loadFilm,
            onRefresh: (self) => {
              position.value = self.progress
              updateSteps()
              showFrame()
            },
          },
          onUpdate: () => {
            showFrame()
            updateSteps()
          },
        })

        return () => {
          film.removeEventListener('seeked', onSeeked)
          film.removeEventListener('loadeddata', onLoaded)
          film.removeAttribute('data-ready')
          film.removeAttribute('src')
          film.load()
          steps.forEach((step) => step.removeAttribute('data-active'))
        }
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
