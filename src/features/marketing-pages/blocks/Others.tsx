import { ArrowRight } from 'lucide-react'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref, type RoutePath } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { groups } from '../data/groups'
import { drawings } from '../drawings'
import type { OthersBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import styles from './Others.module.css'
import { Section } from './Section'

/** The way from one page of a group to the others. */
export function Others({ group, heading, current, ...place }: OthersBlock & Placement & { current: RoutePath }) {
  const { heading: name, pages } = groups[group]
  const others = pages.filter(({ path }) => path !== current)
  return (
    <Section {...place}>
      <SectionIntro id={place.id} heading={heading ?? name} centered />
      <ul className={cx(styles.row, others.length === 5 && styles.five)}>
        {others.map(({ title, path, drawing }) => {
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
