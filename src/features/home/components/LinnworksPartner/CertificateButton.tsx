'use client'

import { Maximize2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import styles from './LinnworksPartner.module.css'

interface CertificateButtonProps {
  src: string
  alt: string
  caption: string
}

/** Shows the partner certificate thumbnail and opens a larger preview on click. */
export function CertificateButton({ src, alt, caption }: CertificateButtonProps) {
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
        className={styles.certificateButton}
        aria-label={`View larger: ${alt}`}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <img className={styles.certificate} src={src} alt={alt} width={340} height={240} loading="lazy" decoding="async" />
        <span className={styles.zoomHint} aria-hidden="true">
          <Maximize2 size={14} />
        </span>
      </button>

      {open && (
        <dialog
          ref={dialogRef}
          className={styles.dialog}
          aria-label={alt}
          data-lenis-prevent
          onCancel={() => setOpen(false)}
          onClick={event => event.target === event.currentTarget && setOpen(false)}
        >
          <div className={styles.dialogCard}>
            <button
              type="button"
              className={styles.dialogClose}
              aria-label="Close certificate preview"
              onClick={() => setOpen(false)}
            >
              <X size={20} aria-hidden="true" />
            </button>
            <img className={styles.dialogImage} src={src} alt={alt} width={340} height={240} decoding="async" />
            <p className={styles.dialogCaption}>{caption}</p>
          </div>
        </dialog>
      )}
    </>
  )
}
