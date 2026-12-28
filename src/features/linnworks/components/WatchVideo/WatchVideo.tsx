import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { video } from '../../data/content'
import { Unveil } from '../FeatureCards/Unveil'
import { VideoPlayer } from './VideoPlayer'
import styles from './WatchVideo.module.css'

/** Without props, the video of the Macros page. */
export function WatchVideo(props: Partial<typeof video>) {
  const { kicker, heading, id, poster } = { ...video, ...props }

  return (
    <RevealSection className={styles.section} aria-labelledby="video-heading">
      <div className="wrap">
        <SectionIntro id="video-heading" kicker={kicker} heading={heading} centered />
        <Unveil>
          <VideoPlayer id={id} poster={poster} title={heading} />
        </Unveil>
      </div>
    </RevealSection>
  )
}
