'use client'

import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cx } from '@/shared/lib/cx'
import type { Video } from '../../about.types'
import { Photo } from '../Photo'
import styles from './OurWork.module.css'
import { VideoDialog } from './VideoDialog'

/** A row of video thumbnails that scrolls sideways. A click opens the video. */
export function VideoCarousel({ videos }: { videos: Video[] }) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)
  // How many positions the row can stop at: fewer when several videos fit side by side
  const [stops, setStops] = useState(videos.length)
  const [playing, setPlaying] = useState<number | null>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const update = () => {
      const end = track.scrollWidth - track.clientWidth
      const last = Math.max(0, Math.round(end / slideStep(track)))
      setStops(last + 1)
      // The end may lie less than a whole step further, so it always counts as the last stop
      setIndex(track.scrollLeft >= end - 2 ? last : Math.round(track.scrollLeft / slideStep(track)))
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(track)
    track.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      track.removeEventListener('scroll', update)
    }
  }, [])

  const goTo = (stop: number) => {
    const track = trackRef.current
    track?.scrollTo({ left: stop * slideStep(track) })
  }

  return (
    <div role="group" aria-roledescription="carousel" aria-labelledby="our-work-heading">
      <ul className={styles.track} ref={trackRef}>
        {videos.map(({ youtubeId, thumbnail }, i) => (
          <li className={styles.slide} key={youtubeId}>
            <button
              type="button"
              className={styles.video}
              aria-label={`Play video ${i + 1}`}
              onClick={() => setPlaying(i)}
            >
              <Photo src={thumbnail} alt="" width={640} height={360} />
              <span className={styles.play} aria-hidden="true">
                <Play size={24} fill="currentColor" strokeWidth={0} />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => goTo(index - 1)}
          aria-disabled={index === 0}
          aria-label="Previous videos"
        >
          <ChevronLeft size={20} strokeWidth={2.2} aria-hidden="true" />
        </button>
        <div className={styles.ticks}>
          {Array.from({ length: stops }, (_, i) => (
            <button
              key={i}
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
          onClick={() => goTo(index + 1)}
          aria-disabled={index === stops - 1}
          aria-label="Next videos"
        >
          <ChevronRight size={20} strokeWidth={2.2} aria-hidden="true" />
        </button>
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

/** Distance between the left edges of two slides. */
function slideStep(track: HTMLElement) {
  const [first, second] = track.children as unknown as HTMLElement[]
  return second.offsetLeft - first.offsetLeft
}
