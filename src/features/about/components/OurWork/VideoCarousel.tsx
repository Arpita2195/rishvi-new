'use client'

import { useRef, useState } from 'react'
import { SliderControls } from '@/shared/components/ui/SliderControls'
import { PlayMark, VideoDialog } from '@/shared/components/ui/VideoDialog'
import type { Video } from '../../about.types'
import { Photo } from '@/shared/components/ui/Photo'
import styles from './OurWork.module.css'
import { COPIES, useVideoLoop } from './useVideoLoop'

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
          videos.map(({ youtubeId, title, thumbnail }, i) => {
            // The other copies only keep the row endless: the mouse can use them, nothing else needs to
            const isCopy = copy !== 1
            return (
              <li className={styles.slide} key={`${copy}-${youtubeId}`} aria-hidden={isCopy}>
                <button
                  type="button"
                  className={styles.video}
                  aria-label={`Play video: ${title}`}
                  tabIndex={isCopy ? -1 : undefined}
                  onMouseDown={isCopy ? e => e.preventDefault() : undefined}
                  onClick={() => setPlaying(i)}
                >
                  <Photo src={thumbnail} alt="" width={1280} height={720} />
                  <PlayMark />
                </button>
              </li>
            )
          }),
        )}
      </ul>

      <SliderControls
        previousLabel="Previous videos"
        nextLabel="Next videos"
        itemLabels={videos.map(({ title }) => `Go to video: ${title}`)}
        active={index}
        onMove={move}
        onSelect={goTo}
        autoplay={
          reducedMotion
            ? undefined
            : {
                stopped,
                label: stopped ? 'Start moving the videos' : 'Stop moving the videos',
                onToggle: () => setStopped(!stopped),
              }
        }
      />

      {playing !== null && (
        <VideoDialog
          youtubeId={videos[playing].youtubeId}
          label={videos[playing].title}
          onClose={() => setPlaying(null)}
        />
      )}
    </div>
  )
}
