'use client'

import { useState } from 'react'
import { PlayMark, VideoDialog } from '@/shared/components/ui/VideoDialog'
import styles from './Video.module.css'

/** A YouTube video in an article: a card with its title. Nothing loads from YouTube before the click. */
export function Video({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false)
  return (
    <>
      <button type="button" className={styles.card} aria-label={`Play video: ${title}`} onClick={() => setPlaying(true)}>
        <PlayMark />
        <span className={styles.title}>{title}</span>
      </button>
      {playing && <VideoDialog youtubeId={id} label={title} onClose={() => setPlaying(false)} />}
    </>
  )
}
