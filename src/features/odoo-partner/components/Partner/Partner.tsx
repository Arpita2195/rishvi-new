import { Photo } from '@/shared/components/ui/Photo'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { partner, video } from '../../data/content'
import styles from './Partner.module.css'
import { VideoButton } from './VideoButton'

export function Partner() {
  return (
    <RevealSection className={styles.section} aria-labelledby="partner-heading">
      <div className="wrap">
        <div className={styles.band}>
          <div className={styles.copy}>
            <SectionIntro id="partner-heading" {...partner} />
          </div>
          <VideoButton youtubeId={video.youtubeId} title={video.title}>
            <Photo src={video.picture} alt="" width={1280} height={720} imgClassName={styles.picture} />
          </VideoButton>
        </div>
      </div>
    </RevealSection>
  )
}
