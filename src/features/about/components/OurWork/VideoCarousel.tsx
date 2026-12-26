'use client'

import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useRef, useState } from 'react'
import { cx } from '@/shared/lib/cx'
import type { Video } from '../../about.types'
import { Photo } from '../Photo'
import styles from './OurWork.module.css'
import { COPIES, useVideoLoop } from './useVideoLoop'
import { VideoDialog } from './VideoDialog'

/** An endless row of video thumbnails that moves by itself. A click opens the video. */
export function VideoCarousel({ videos }: { videos: Video[] }) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [playing, setPlaying] = useState<number | null>(null)
  const [stopped, setStopped] = useState(false)
  const { index, move, goTo, reducedMotion } = useVideoLoop(trackRef, {
    count: videos.length,
    autoplay: !stopped && playing === null,
  })

  return (
    <div role="group" aria-roledescription="carousel" aria-labelledby="our-work-heading">
      <ul className={styles.track} ref={trackRef}>
        {Array.from({ length: COPIES }, (_, copy) =>
          videos.map(({ youtubeId, thumbnail }, i) => {
            // The other copies only keep the row endless: the mouse can use them, nothing else needs to
            const isCopy = copy !== 1
            return (
              <li className={styles.slide} key={`${copy}-${youtubeId}`} aria-hidden={isCopy}>
                <button
                  type="button"
                  className={styles.video}
                  aria-label={`Play video ${i + 1}`}
                  tabIndex={isCopy ? -1 : undefined}
                  onMouseDown={isCopy ? e => e.preventDefault() : undefined}
                  onClick={() => setPlaying(i)}
                >
                  <Photo src={thumbnail} alt="" width={1280} height={720} />
                  <span className={styles.play} aria-hidden="true">
                    <Play size={24} fill="currentColor" strokeWidth={0} />
                  </span>
                </button>
              </li>
            )
          }),
        )}
      </ul>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => move(-1)}
          aria-label="Previous videos"
        >
          <ChevronLeft size={20} strokeWidth={2.2} aria-hidden="true" />
        </button>
        <div className={styles.ticks}>
          {videos.map(({ youtubeId }, i) => (
            <button
              key={youtubeId}
              type="button"
              className={cx(styles.tick, i === index && styles.isActive)}
              aria-label={`Go to video ${i + 1}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => move(1)}
          aria-label="Next videos"
        >
          <ChevronRight size={20} strokeWidth={2.2} aria-hidden="true" />
        </button>
        {!reducedMotion && (
          <button
            type="button"
            className={cx(styles.arrow, styles.toggle)}
            onClick={() => setStopped(!stopped)}
            aria-label={stopped ? 'Start moving the videos' : 'Stop moving the videos'}
          >
            {stopped ? (
              <Play size={13} fill="currentColor" strokeWidth={0} aria-hidden="true" />
            ) : (
              <Pause size={13} fill="currentColor" strokeWidth={0} aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {playing !== null && (
        <VideoDialog
          youtubeId={videos[playing].youtubeId}
          label={`Video ${playing + 1}`}
          onClose={() => setPlaying(null)}
        />
      )}
    </div>
  )
}
