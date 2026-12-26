import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { jobOpenings } from '../../data/content'
import { jobs } from '../../data/jobs'
import styles from './JobOpenings.module.css'
import { JobTabs } from './JobTabs'

export function JobOpenings() {
  return (
    <RevealSection className={styles.section} aria-labelledby="jobs-heading">
      <div className="wrap">
        <SectionIntro
          id="jobs-heading"
          kicker={jobOpenings.kicker}
          heading={jobOpenings.heading}
          lead={jobOpenings.lead}
          centered
        />
        <div data-motion="reveal" data-delay="0.1">
          <JobTabs jobs={jobs} listTitle={jobOpenings.listTitle} />
        </div>
      </div>
    </RevealSection>
  )
}
