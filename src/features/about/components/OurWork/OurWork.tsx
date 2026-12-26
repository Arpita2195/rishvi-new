import { ourWork } from '../../data/content'
import { videos } from '../../data/videos'
import { RevealSection } from '../RevealSection'
import { SectionIntro } from '../SectionIntro'
import styles from './OurWork.module.css'
import { VideoCarousel } from './VideoCarousel'

export function OurWork() {
  return (
    <RevealSection className={styles.section} aria-labelledby="our-work-heading">
      <div className="wrap">
        <SectionIntro id="our-work-heading" kicker={ourWork.kicker} heading={ourWork.heading} centered />
        <div data-motion="reveal">
          <VideoCarousel videos={videos} />
        </div>
      </div>
    </RevealSection>
  )
}
