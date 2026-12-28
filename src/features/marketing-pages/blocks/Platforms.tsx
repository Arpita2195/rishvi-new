import { ArrowRight } from 'lucide-react'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref } from '@/shared/config/routes'
import { keepWhole } from '@/shared/lib/keepWhole'
import { platformLink, platforms } from '../data/platforms'
import type { PlatformsBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { Drawing } from './Drawing'
import styles from './Platforms.module.css'
import { Section } from './Section'

export function Platforms({ kicker, heading, ...place }: PlatformsBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} centered />
      <ul className={styles.grid}>
        {platforms.map(({ title, text, path, drawing }) => (
          <li key={path} className={styles.card}>
            <Drawing name={drawing} className={styles.scene} />
            <div className={styles.body}>
              <h3 className={styles.title}>{keepWhole(title)}</h3>
              <p className={styles.text}>{keepWhole(text)}</p>
              {/* The link covers the whole card */}
              <a className={styles.link} href={pageHref(path)} aria-label={`${platformLink}: ${title}`}>
                {platformLink}
                <ArrowRight className={styles.arrow} size={17} strokeWidth={2.2} aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
