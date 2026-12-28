'use client'

import { useState, type ReactNode } from 'react'
import { PlayMark, VideoDialog } from '@/shared/components/ui/VideoDialog'
import styles from './Partner.module.css'

interface VideoButtonProps {
  youtubeId: string
  title: string
  /** The picture on the button. */
  children: ReactNode
}

/** Opens the video over the page. */
export function VideoButton({ youtubeId, title, children }: VideoButtonProps) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" className={styles.video} aria-label={`Play video: ${title}`} onClick={() => setOpen(true)}>
        {children}
        <PlayMark />
      </button>
      {open && <VideoDialog youtubeId={youtubeId} label={title} onClose={() => setOpen(false)} />}
    </>
  )
}
