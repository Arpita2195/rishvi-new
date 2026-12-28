import type { CSSProperties } from 'react'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import type { TextItem } from '@/shared/types/content'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import { storeSpots, StoreMapScene } from '../drawings/StoreMapScene'
import type { StoreMapBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { PointsMotion } from './PointsMotion'
import { Section } from './Section'
import styles from './StoreMap.module.css'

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

/**
 * The line from a title to its part of the store. The middle ones go down beside the store first,
 * so they do not cross what stands on its walls.
 */
function Lead({ point, spot: [x, y] }: { point: number; spot: readonly [number, number] }) {
  const right = point > 2
  const row = point % 3
  return (
    <div
      className={cx(styles.lead, styles[`row${row}`], right && styles.fromRight)}
      style={{ '--x': right ? -x : x, '--y': y } as CSSProperties}
      data-point={point}
    >
      {row === 1 && <span className={styles.stub} data-build="fill" data-at={point} data-span="0.1" />}
      <span className={styles.along} data-build="fill" data-at={point + (row === 1 ? 0.25 : 0)} data-span={row === 1 ? 0.15 : 0.25} />
      <span className={styles.up} data-build="grow" data-at={point + (row === 1 ? 0.1 : 0.25)} data-span="0.15" />
      <span className={styles.end} data-build="pop" data-at={point + 0.4} data-span="0.15" />
    </div>
  )
}

export function StoreMap({ kicker, heading, items, ...place }: StoreMapBlock & Placement) {
  const half = Math.ceil(items.length / 2)
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} centered />
      <PointsMotion className={styles.grid}>
        <Points items={items.slice(0, half)} from={0} className={styles.left} />
        <div className={styles.scene} data-motion="scene" aria-hidden="true">
          <StoreMapScene />
          {storeSpots.map((spot, i) => (
            <Lead key={i} point={i} spot={spot} />
          ))}
        </div>
        <Points items={items.slice(half)} from={half} className={styles.right} />
      </PointsMotion>
    </Section>
  )
}
