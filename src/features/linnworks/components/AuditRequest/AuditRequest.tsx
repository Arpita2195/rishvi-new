import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { routes, type RoutePath } from '@/shared/config/routes'
import { site } from '@/shared/config/site'
import type { Picture } from '../../linnworks.types'
import styles from './AuditRequest.module.css'

/**
 * The audit is still requested with the forms on the current WordPress site.
 * Change this before rishvi.co.uk moves to this project: the link would then point to its own page.
 */
interface Props {
  heading: string
  topics: string[]
  note: string
  image: Picture
  /** The page whose form on the current site is used. */
  page?: RoutePath
}

export function AuditRequest({ heading, topics, note, image, page = routes.linnworksEfficiencyAudit }: Props) {
  const { alt, ...picture } = image

  return (
    <RevealSection id="request-audit" className={styles.section} aria-labelledby="request-heading">
      <div className="wrap">
        <div className={styles.panel}>
          <div>
            <SectionIntro id="request-heading" kicker="Contact Us" heading={heading} />
            <p className={styles.label}>What Do You Need Help With?</p>
            <ul className={styles.topics}>
              {topics.map((topic, i) => (
                <li key={topic} data-motion="pop" data-delay={Math.min(i * 0.04, 0.3)}>
                  {topic}
                </li>
              ))}
            </ul>
            <Button href={`${site.url}${page}#contact`}>Request My Free Audit</Button>
            <p className={styles.note}>{note}</p>
          </div>
          <img {...picture} alt={alt} loading="lazy" data-motion="reveal-right" />
        </div>
      </div>
    </RevealSection>
  )
}
