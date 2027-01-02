'use client'

import { Maximize2, X } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Picture } from '../../linnworks.types'
import styles from './ConfigureSteps.module.css'

/** Clicking a setup screenshot opens it in a smooth in-page lightbox instead of a new tab. */
export function ScreenshotButton({ image, label }: { image: Picture; label: string }) {
  const [open, setOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (!open) return
    const dialog = dialogRef.current
    const opener = document.activeElement
    dialog?.showModal()
    return () => {
      dialog?.close()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        className={styles.shot}
        onClick={() => setOpen(true)}
        aria-label={`View full size: ${label}`}
        data-motion="shot"
      >
        <span className={styles.dots} aria-hidden="true" />
        <img
          {...image}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          data-tall={image.height > image.width || undefined}
          style={{ '--width': image.width, '--height': image.height } as CSSProperties}
        />
        <span className={styles.enlarge}>
          <Maximize2 size={14} aria-hidden="true" /> View full size
        </span>
      </button>

      {open && (
        <dialog
          ref={dialogRef}
          className={styles.dialog}
          aria-label={label}
          data-lenis-prevent
          onCancel={() => setOpen(false)}
          onClick={e => e.target === e.currentTarget && setOpen(false)}
        >
          <div className={styles.lightbox}>
            <button
              type="button"
              className={styles.close}
              onClick={() => setOpen(false)}
              aria-label="Close screenshot"
            >
              <X size={22} strokeWidth={2.2} aria-hidden="true" />
            </button>
            <img {...image} alt={image.alt} decoding="async" className={styles.fullImage} />
          </div>
        </dialog>
      )}
    </>
  )
}
