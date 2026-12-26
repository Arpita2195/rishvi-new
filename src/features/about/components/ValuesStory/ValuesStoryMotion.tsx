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

        const showFrame = () => {
          // A new seek waits for the last one, so fast scrolling cannot pile them up.
          if (film.readyState < HTMLMediaElement.HAVE_METADATA || film.seeking) return
          const time = position.value * Math.max(0, film.duration - 0.05)
          if (Math.abs(film.currentTime - time) > 0.02) film.currentTime = time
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
              film.currentTime = 0.001
              showFrame()
            })
        }

        film.addEventListener('seeked', onSeeked)
        film.addEventListener('loadeddata', onLoaded, { once: true })

        // The film is only downloaded when the visitor comes near it.
        ScrollTrigger.create({
          trigger: story,
          start: 'top bottom+=1200',
          once: true,
          onEnter: () => {
            const small = story.clientWidth * window.devicePixelRatio <= 800 || window.innerWidth <= 600
            film.src = (small ? film.dataset.srcSmall : film.dataset.src) ?? ''
            film.preload = 'auto'
            film.load()
          },
        })

        gsap.to(position, {
          value: 1,
          ease: 'none',
          scrollTrigger: { trigger: story, start: 'top 82%', end: 'center 48%', scrub: 0.3 },
          onUpdate: () => {
            showFrame()
            steps.forEach((step, i) => step.toggleAttribute('data-active', position.value > (STEP_AT[i] ?? 1)))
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
