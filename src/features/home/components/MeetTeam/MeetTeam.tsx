import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import styles from './MeetTeam.module.css'

export function MeetTeam() {
  return (
    <RevealSection className={styles.section} aria-labelledby="meet-team-heading">
      <div className="wrap">
        <SectionIntro
          id="meet-team-heading"
          kicker="Our Team"
          heading="Meet Our Team"
          lead="The people behind our Linnworks, Odoo, e-invoicing and custom software work."
          centered
        />

        <figure className={styles.frame} data-motion="reveal" data-delay="0.08">
          <div className={styles.media}>
            <img
              src="/home/rishvi-team-1280.webp"
              srcSet="/home/rishvi-team-640.webp 640w, /home/rishvi-team-1280.webp 1280w, /home/rishvi-team.webp 1600w"
              sizes="(max-width: 768px) 94vw, 1120px"
              alt="The Rishvi team standing together in the office"
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
              className={styles.photo}
            />
          </div>
        </figure>
      </div>
    </RevealSection>
  )
}
