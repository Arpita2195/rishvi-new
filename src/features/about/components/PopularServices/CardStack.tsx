'use client'

import { useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { MousePointerClick } from 'lucide-react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'
import { pageHref } from '@/shared/config/routes'
import type { PopularService } from '../../data/popularServices'
import { ServiceDialog } from './ServiceDialog'
import styles from './PopularServices.module.css'

/**
 * A fan of cards. A click takes one out: it grows to the middle of the window, shows its text and
 * button, and goes back to its place. Without JavaScript each card is a link to its page.
 */
export function CardStack({ services, hint }: { services: readonly PopularService[]; hint: string }) {
  const root = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<{ index: number; card: HTMLElement } | null>(null)

  // The pile opens into a fan on desktop; on phones keep cards cleanly in place inside their box
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ motion: media.motion, desktop: '(min-width: 761px)' }, ({ conditions }) => {
        if (!conditions!.motion) return
        const { all, one } = motionTargets(root)
        const stack = one('stack')
        if (!conditions!.desktop) {
          gsap.from(all('service'), {
            y: 14,
            duration: 0.45,
            stagger: 0.04,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: stack, start: 'top 92%', once: true },
          })
          return
        }
        // If already scrolled into view on mount, leave cards fanned instead of snapping them inward.
        const initialBox = stack.getBoundingClientRect()
        if (initialBox.top < window.innerHeight * 0.85) return

        const offset = (card: HTMLElement) => {
          const middle = stack.getBoundingClientRect()
          const box = card.getBoundingClientRect()
          const dx = middle.left + middle.width / 2 - (box.left + box.width / 2)
          const dy = middle.top + middle.height / 2 - (box.top + box.height / 2)
          // Transform runs inside the slot's CSS rotate, so counter-rotate the delta.
          const rawRotate = getComputedStyle(card).rotate
          const deg = rawRotate && rawRotate !== 'none' ? (rawRotate.endsWith('rad') ? (parseFloat(rawRotate) * 180) / Math.PI : parseFloat(rawRotate) || 0) : 0
          const rad = (-deg * Math.PI) / 180
          return {
            x: dx * Math.cos(rad) - dy * Math.sin(rad),
            y: dx * Math.sin(rad) + dy * Math.cos(rad),
          }
        }

        gsap.from(all('service'), {
          x: (_, card: HTMLElement) => offset(card).x,
          y: (_, card: HTMLElement) => offset(card).y,
          duration: 0.8,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: stack, start: 'top 85%', once: true, invalidateOnRefresh: true },
        })
      })
    },
    { scope: root },
  )

  const take = (event: MouseEvent<HTMLAnchorElement>, index: number) => {
    // A new tab or window stays possible
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    setOpen({ index, card: event.currentTarget })
  }

  return (
    <div ref={root}>
      <ul className={styles.stack} data-motion="stack">
        {services.map(({ name, image, focus, href }, i) => (
          <li key={name} className={styles.slot} style={{ '--turn': i - (services.length - 1) / 2 } as CSSProperties} data-motion="service">
            <a
              href={pageHref(href)}
              className={styles.card}
              aria-haspopup="dialog"
              data-taken={open?.index === i || undefined}
              onClick={event => take(event, i)}
            >
              <img src={image} alt="" width="1500" height="1000" loading="lazy" decoding="async" style={{ objectPosition: focus }} />
              <span className={styles.name}>{name}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className={styles.hint}>
        <MousePointerClick size={17} strokeWidth={2} aria-hidden="true" />
        {hint}
      </p>
      {open && <ServiceDialog service={services[open.index]} card={open.card} onClose={() => setOpen(null)} />}
    </div>
  )
}
