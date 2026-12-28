import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import type { TextItem } from '@/shared/types/content'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import { drawings } from '../drawings'
import type { SpotlightBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { PointsMotion } from './PointsMotion'
import { Section } from './Section'
import styles from './Spotlight.module.css'

function Points({ items, from, className }: { items: readonly TextItem[]; from: number; className?: string }) {
  return (
    <ul className={cx(styles.points, className)}>
      {items.map(({ title, text }, i) => (
        <li key={title} data-motion="point" data-point={from + i}>
          <h3 className={styles.title}>{keepWhole(title)}</h3>
          <p>{keepWhole(text)}</p>
        </li>
      ))}
    </ul>
  )
}

export function Spotlight({ kicker, heading, lead, items, drawing, ...place }: SpotlightBlock & Placement) {
  const Scene = drawings[drawing]
  const half = Math.ceil(items.length / 2)
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} lead={lead} centered />
      <PointsMotion className={styles.grid}>
        <Points items={items.slice(0, half)} from={0} />
        <div className={styles.scene} data-motion="scene" aria-hidden="true">
          <Scene />
        </div>
        <Points items={items.slice(half)} from={half} />
      </PointsMotion>
    </Section>
  )
}
