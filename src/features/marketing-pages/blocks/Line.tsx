import { ArrowRight } from 'lucide-react'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref } from '@/shared/config/routes'
import { keepWhole } from '@/shared/lib/keepWhole'
import { groups } from '../data/groups'
import type { LineBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { Drawing } from './Drawing'
import styles from './Line.module.css'
import { Section } from './Section'

/** The words of the link to a page, as on the live site. */
const READ_MORE = 'Read More'

export function Line({ kicker, heading, group, ...place }: LineBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} centered />
      <ul className={styles.line}>
        {groups[group].pages.map(({ title, text, path, drawing }) => (
          <li key={path} className={styles.station} data-motion="reveal">
            <Drawing name={drawing} className={styles.scene} />
            <div className={styles.body}>
              <h3 className={styles.title}>{keepWhole(title)}</h3>
              <p>{keepWhole(text)}</p>
              {/* The link covers the whole station */}
              <a className={styles.link} href={pageHref(path)} aria-label={`${READ_MORE}: ${title}`}>
                {READ_MORE}
                <ArrowRight className={styles.arrow} size={17} strokeWidth={2.2} aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
