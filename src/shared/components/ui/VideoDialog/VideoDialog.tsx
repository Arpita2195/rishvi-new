'use client'

import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import styles from './VideoDialog.module.css'

interface VideoDialogProps {
  youtubeId: string
  label: string
  onClose: () => void
}

/**
 * Plays one YouTube video over the page. It is only rendered while open, so nothing
 * loads from YouTube before a click, and closing it stops the video.
 */
export function VideoDialog({ youtubeId, label, onClose }: VideoDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    const opener = document.activeElement
    dialog?.showModal()
    return () => {
      dialog?.close()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={label}
      data-lenis-prevent
      onCancel={onClose}
      // Only a click on the backdrop has the dialog itself as its target
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className={styles.player}>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close video">
          <X size={22} strokeWidth={2.2} aria-hidden="true" />
        </button>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={label}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </dialog>
  )
}
