import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { ourWork } from '../../data/content'
import { videos } from '../../data/videos'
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
