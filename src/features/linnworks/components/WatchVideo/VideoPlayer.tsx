'use client'

import { useState } from 'react'
import { PlayMark } from '@/shared/components/ui/VideoDialog'
import styles from './WatchVideo.module.css'

/** A picture until it is clicked, so nothing is loaded from YouTube before the visitor asks. */
export function VideoPlayer({ id, poster, title }: { id: string; poster: string; title: string }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className={styles.player}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
          <img src={poster} alt="" width="1280" height="720" loading="lazy" decoding="async" />
          <PlayMark />
        </button>
      )}
    </div>
  )
}
