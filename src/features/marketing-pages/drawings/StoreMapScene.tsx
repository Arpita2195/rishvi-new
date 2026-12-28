import type { ReactNode } from 'react'
import { Awning, Block, Flat, Floor, Front, Side, toPath } from './iso'
import { drawingStyles as styles } from '@/shared/components/ui/FlatDrawing'

/** Where the leads meet the store, from the middle of the drawing, which is 480 wide. One for each part. */
export const storeSpots = [
  [36, -156],
  [-120, 0],
  [-70, 81],
  [179, -152],
  [120, 0],
  [62, 104],
] as const

function Part({ point, children }: { point: number; children: ReactNode }) {
  return (
    <g className={styles.part} data-point={point}>
      <g data-build="move" data-y="-26" data-at={point + 0.1} data-span="0.6">
        <g data-build="pop" data-at={point + 0.1} data-span="0.4">
          {children}
        </g>
      </g>
    </g>
  )
}

/**
 * An open store with one part for each of the six services, in their order: the shop window, the control
 * desk, the awning and its colours, the connected apps, the card terminal and the care around it.
 */
export function StoreMapScene() {
  return (
    <svg className={`${styles.drawing} ${styles.map}`} viewBox="-240 -230 480 460" focusable="false">
      <g transform="translate(0 -108)">
        <Floor size={[9, 9]} />
        <Block at={[0.3, 0.3, 0]} size={[8.1, 0.3, 4]} tone="floor" />
        <Block at={[0.3, 0.6, 0]} size={[0.3, 7.6, 4]} tone="floor" />
        <Side at={[0.61, 1.1, 1.5]} d={2.4} h={1.6} className={styles.glass} />
        <Block at={[0.7, 0.9, 0]} size={[0.7, 2.6, 0.8]} tone="violetTint" />
        <Block at={[0.8, 1.2, 0.8]} size={[0.5, 0.6, 0.6]} tone="blue" />
        <Block at={[0.8, 2.3, 0.8]} size={[0.5, 0.6, 0.8]} tone="violet" />

        <Part point={3}>
          <path className={styles.connection} d={toPath([[3.8, 0.5, 5], [4.9, 0.5, 5.6]])} />
          <path className={styles.connection} d={toPath([[5.9, 0.5, 5.6], [7, 0.5, 5]])} />
          <Block at={[2.8, 0.1, 4.4]} size={[1, 1, 1]} tone="violetTint" />
          <Block at={[4.9, 0.1, 5]} size={[1, 1, 1]} tone="violet" />
          <Block at={[7, 0.1, 4.4]} size={[1, 1, 1]} tone="blue" />
        </Part>

        <Part point={0}>
          <Block at={[2, 0.7, 0]} size={[5.6, 0.9, 0.8]} tone="violetTint" />
          <Front at={[1.8, 0.62, 1.6]} w={6} h={2.1} className={styles.navy} />
          <Front at={[2, 0.62, 1.78]} w={5.6} h={1.74} className={styles.white} />
          {[2.2, 4, 5.8].map((x, i) => (
            <Front key={x} at={[x, 0.62, 1.96]} w={1.6} h={1.38} className={i === 1 ? styles.blueTint : styles.violetTint} />
          ))}
          <Block at={[2.4, 0.8, 0.8]} size={[0.8, 0.6, 0.7]} tone="violet" />
          <Block at={[4.3, 0.8, 0.8]} size={[0.8, 0.6, 0.5]} tone="blue" />
          <Block at={[6.2, 0.8, 0.8]} size={[0.8, 0.6, 0.8]} tone="violet" />
        </Part>

        <Part point={1}>
          <Block at={[0.9, 4.9, 0]} size={[1.3, 2.6, 1]} tone="navy" />
          <Block at={[1.2, 5.1, 1]} size={[0.18, 2.2, 1.5]} tone="navy" />
          <Side at={[1.39, 5.22, 1.14]} d={1.96} h={1.22} className={styles.white} />
          <Side at={[1.4, 5.4, 1.96]} d={1.1} h={0.2} className={styles.violet} />
          <Side at={[1.4, 5.4, 1.62]} d={1.55} h={0.2} className={styles.blueTint} />
          <Side at={[1.4, 5.4, 1.3]} d={0.8} h={0.18} className={styles.violetTint} />
          {[5.2, 5.95, 6.7].map((y, i) => (
            <Side key={y} at={[2.21, y, 0.34]} d={0.42} h={0.36} className={i === 1 ? styles.blue : styles.violetTint} />
          ))}
        </Part>

        <Part point={4}>
          <Block at={[6.4, 2.5, 0]} size={[1.5, 2, 1.1]} tone="white" />
          <Side at={[7.91, 2.75, 0.3]} d={1.5} h={0.45} className={styles.violetTint} />
          <Block at={[6.8, 3.1, 1.1]} size={[0.8, 1, 0.35]} tone="navy" />
          <Flat at={[6.92, 3.22, 1.46]} w={0.55} d={0.34} className={styles.blueTint} />
          <g data-build="move" data-y="-22" data-at="4.4" data-span="0.4">
            <Block at={[6.9, 2.2, 1.75]} size={[0.6, 1, 0.1]} tone="violet" />
            <Flat at={[7.15, 2.3, 1.86]} w={0.14} d={0.8} className={styles.white} />
          </g>
        </Part>

        <Part point={2}>
          <Block at={[3.9, 8, 0]} size={[0.18, 0.18, 2.3]} tone="navy" />
          <Block at={[4.2, 7.1, 0]} size={[3.1, 0.9, 0.7]} tone="violetTint" />
          <Block at={[4.4, 7.2, 0.7]} size={[0.7, 0.6, 0.7]} tone="violet" />
          <Block at={[5.4, 7.2, 0.7]} size={[0.7, 0.6, 0.5]} tone="blue" />
          <Block at={[6.4, 7.2, 0.7]} size={[0.7, 0.6, 0.6]} tone="violet" />
          <Block at={[7.5, 8, 0]} size={[0.18, 0.18, 2.3]} tone="navy" />
          <Awning at={[3.7, 7, 2.3]} w={4.2} d={1.3} h={0.75} />
        </Part>

        <Part point={5}>
          <Block at={[7.5, 5.9, 0]} size={[1.2, 1.1, 0.9]} tone="blue" />
          <Side at={[8.71, 6.15, 0.32]} d={0.6} h={0.22} className={styles.white} />
          <g transform="translate(16 40) scale(0.8)">
            <path className={styles.shieldEdge} d="M27 124L54 134V160C54 179 43 190 27 197C11 190 0 179 0 160V134Z" />
            <path className={styles.markTickSmall} d="M15 160L24 170L40 150" />
          </g>
        </Part>
      </g>
    </svg>
  )
}
