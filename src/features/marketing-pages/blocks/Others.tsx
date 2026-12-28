import { ArrowRight } from 'lucide-react'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref, type RoutePath } from '@/shared/config/routes'
import { platforms, platformsHeading } from '../data/platforms'
import { drawings } from '../drawings'
import type { Placement } from '../PageRenderer'
import styles from './Others.module.css'
import { Section } from './Section'

/** The way from one platform page to the others. */
export function Others({ current, ...place }: Placement & { current: RoutePath }) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} heading={platformsHeading} centered />
      <ul className={styles.row}>
        {platforms
          .filter(({ path }) => path !== current)
          .map(({ title, path, drawing }) => {
            const Scene = drawings[drawing]
            return (
              <li key={path}>
                <a className={styles.card} href={pageHref(path)}>
                  <span className={styles.scene} aria-hidden="true">
                    <Scene />
                  </span>
                  <span className={styles.title}>
                    {title}
                    <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                </a>
              </li>
            )
          })}
      </ul>
    </Section>
  )
}
