'use client'

import { Check, X } from 'lucide-react'
import { useRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { Button } from '@/shared/components/ui/Button'
import { pageHref } from '@/shared/config/routes'
import type { PopularService } from '../../data/popularServices'
import styles from './PopularServices.module.css'

interface ServiceDialogProps {
  service: PopularService
  /** The card in the stack that this one comes out of */
  card: HTMLElement
  onClose: () => void
}

/** The large card. It starts exactly where the small one lies and goes back there. */
export function ServiceDialog({ service, card, onClose }: ServiceDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const closing = useRef(false)
  const resting = useRef<DOMRect | null>(null)

  const readRotation = (el: HTMLElement | null) => {
    const raw = el ? getComputedStyle(el).rotate : 'none'
    if (!raw || raw === 'none') return 0
    return raw.endsWith('rad') ? (parseFloat(raw) * 180) / Math.PI : parseFloat(raw) || 0
  }

  /** From the large card to the small one, which lies turned in the fan. */
  const place = () => {
    const large = resting.current ?? ref.current!.getBoundingClientRect()
    const small = card.getBoundingClientRect()
    return {
      x: small.left + small.width / 2 - (large.left + large.width / 2),
      y: small.top + small.height / 2 - (large.top + large.height / 2),
      scale: card.offsetWidth / large.width,
      rotation: readRotation(card.parentElement),
    }
  }

  const { contextSafe } = useGSAP(() => {
    const dialog = ref.current!
    dialog.showModal()
    // Capture resting center before gsap.from() moves it, so mid-open close never snaps.
    resting.current = dialog.getBoundingClientRect()
    if (matchMedia(media.motion).matches) gsap.from(dialog, { ...place(), duration: 0.5, ease: 'power3.out', clearProps: 'transform' })
    return () => {
      dialog.close()
      card.focus({ preventScroll: true })
    }
  }, [])

  const goBack = contextSafe(() => {
    if (closing.current) return
    closing.current = true
    const dialog = ref.current!
    if (!matchMedia(media.motion).matches) return onClose()
    dialog.toggleAttribute('data-closing', true)
    gsap.killTweensOf(dialog)
    gsap.to(dialog, { ...place(), duration: 0.4, ease: 'power2.inOut', onComplete: onClose })
  })

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="popular-service-name"
      data-lenis-prevent
      onCancel={event => {
        event.preventDefault()
        goBack()
      }}
      // Only a click on the backdrop has the dialog itself as its target
      onClick={event => event.target === event.currentTarget && goBack()}
    >
      <div className={styles.large}>
        <img src={service.image} alt="" width="1500" height="1000" decoding="async" style={{ objectPosition: service.focus }} />
        <button type="button" className={styles.close} onClick={goBack} aria-label="Close">
          <X size={20} strokeWidth={2.2} aria-hidden="true" />
        </button>
        <div className={styles.info}>
          <h3 id="popular-service-name">{service.name}</h3>
          <p>{service.text}</p>
          {service.fact && (
            <p className={styles.fact}>
              <Check size={16} strokeWidth={3} aria-hidden="true" />
              {service.fact}
            </p>
          )}
          <Button href={pageHref(service.href)}>Explore</Button>
        </div>
      </div>
    </dialog>
  )
}
