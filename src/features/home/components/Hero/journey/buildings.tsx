import { Face, moveTo, toPixels } from '@/shared/components/ui/Isometric'
import { Block, Flat, Front, Line, Parcel, Side } from '../../Stations'
import type { Direction, Place } from './plans'
import styles from './Journey.module.css'

const list = (count: number) => Array.from({ length: count }, (_, i) => i)
const glass = (i: number) => (i % 3 === 1 ? styles.paneLit : styles.pane)

/** A row of windows on the wall that faces down to the left. */
function Windows({ at: [x, y, z], w, count, h = 0.6 }: { at: readonly [number, number, number]; w: number; count: number; h?: number }) {
  const step = w / count
  return list(count).map(i => <Front key={i} at={[x + (i + 0.15) * step, y, z]} w={step * 0.7} h={h} className={glass(i)} />)
}

/** A row of windows on the wall that faces down to the right. */
function SideWindows({ at: [x, y, z], d, count, h = 0.6 }: { at: readonly [number, number, number]; d: number; count: number; h?: number }) {
  const step = d / count
  return list(count).map(i => <Side key={i} at={[x, y + (i + 0.15) * step, z]} d={step * 0.7} h={h} className={glass(i)} />)
}

/** A shop with a striped awning: where the orders come from. */
export function Shop({ blue }: { blue?: boolean }) {
  const tone = blue ? 'blue' : 'violet'
  return (
    <>
      <Block at={[-0.3, -0.3, -0.12]} size={[4.4, 4.4, 0.12]} tone="slab" />
      <Block at={[0, 0, 0]} size={[3.6, 3, 2.3]} tone="white" />
      <Block at={[-0.1, -0.1, 2.3]} size={[3.8, 3.2, 0.25]} tone={tone} />
      <Front at={[0.3, 3.01, 0.3]} w={1.9} h={1} className={styles.pane} />
      <Front at={[2.5, 3.01, 0]} w={0.75} h={1.35} className={styles.door} />
      <SideWindows at={[3.61, 0.3, 0.6]} d={2.4} count={2} h={0.9} />
      {list(6).map(i => {
        const [a, b] = [i * 0.6, i * 0.6 + 0.6]
        return (
          <g key={i} className={i % 2 ? styles.stripeLight : blue ? styles.stripeBlue : styles.stripe}>
            <Face points={[[a, 3, 2.05], [b, 3, 2.05], [b, 3.7, 1.6], [a, 3.7, 1.6]]} />
            <Face points={[[a, 3.7, 1.6], [b, 3.7, 1.6], [b, 3.7, 1.4], [a, 3.7, 1.4]]} />
          </g>
        )
      })}
    </>
  )
}

/** Linnworks, the largest building: a screen with all orders on its front. */
export function Hub() {
  return (
    <>
      <Block at={[-0.6, -0.6, -0.15]} size={[8.6, 8.6, 0.15]} tone="slab" />
      <Block at={[0, 0, 0]} size={[7.2, 7, 2]} tone="violetTint" />
      <Block at={[-0.1, -0.1, 2]} size={[7.4, 7.2, 0.25]} tone="violet" />
      <Windows at={[0.3, 7.01, 0.65]} w={2.1} count={2} h={0.85} />
      <Front at={[2.7, 7.01, 0]} w={1.8} h={1.6} className={styles.door} />
      <Front at={[2.9, 7.02, 0]} w={1.4} h={1.45} className={styles.paneLit} />
      <Windows at={[4.8, 7.01, 0.65]} w={2.1} count={2} h={0.85} />
      <SideWindows at={[7.21, 0.3, 0.65]} d={6.4} count={6} h={0.85} />
      <Block at={[0.7, 0.7, 2.25]} size={[5.8, 5, 4.6]} tone="white" />
      <Block at={[0.6, 0.6, 6.85]} size={[6, 5.2, 0.3]} tone="violet" />
      {[2.7, 3.75, 4.8, 5.85].map(z => (
        <SideWindows key={z} at={[6.51, 0.95, z]} d={4.5} count={5} h={0.62} />
      ))}
      <Front at={[1, 5.71, 2.65]} w={5.2} h={2.75} className={styles.frame} />
      <Front at={[1.1, 5.72, 2.75]} w={5} h={2.55} className={styles.screen} />
      {[0.6, 1, 0.8, 1.35, 1.15, 1.8].map((h, i) => (
        <Front key={h} at={[1.35 + i * 0.38, 5.73, 3]} w={0.27} h={h} className={i % 2 ? styles.accentBlue : styles.accent} />
      ))}
      {[4.75, 4.25, 3.75, 3.25].map((z, i) => (
        <g key={z}>
          <Front at={[3.95, 5.73, z]} w={0.3} h={0.3} className={styles.carton} />
          <Front at={[4.4, 5.73, z + 0.07]} w={i % 2 ? 0.7 : 0.9} h={0.15} className={styles.accentLight} />
          <Front at={[5.45, 5.73, z + 0.04]} w={0.42} h={0.22} className={i % 2 ? styles.accentBlue : styles.accent} />
        </g>
      ))}
      <text className={styles.facade} transform={`${moveTo([1.05, 5.74, 5.75])} matrix(0.866 0.5 0 1 0 0)`}>LINNWORKS</text>
    </>
  )
}

/** The warehouse with its docks. */
export function Warehouse() {
  return (
    <>
      <Block at={[-0.4, -0.4, -0.12]} size={[6.6, 6, 0.12]} tone="slab" />
      <Block at={[0, 0, 0]} size={[5.8, 3.8, 2.4]} tone="white" />
      <Block at={[-0.1, -0.1, 2.4]} size={[6, 4, 0.28]} tone="blue" />
      <Front at={[0, 3.81, 1.9]} w={5.8} h={0.3} className={styles.accentBlue} />
      {[0.4, 2.25, 4.1].map((x, i) => (
        <g key={x}>
          <Front at={[x, 3.81, 0]} w={1.35} h={1.55} className={styles.frame} />
          <Front at={[x + 0.12, 3.82, 0]} w={0.5} h={0.5} className={styles.carton} />
          <Front at={[x + 0.68, 3.82, 0]} w={0.5} h={i === 1 ? 0.9 : 0.55} className={styles.carton} />
        </g>
      ))}
      <SideWindows at={[5.81, 0.3, 0.9]} d={3.2} count={3} h={0.8} />
      <Parcel at={[0.4, 4.4, 0]} s={0.75} />
      <Parcel at={[1.4, 4.5, 0]} s={0.6} />
    </>
  )
}

export function Van() {
  return (
    <>
      <Flat at={[-0.1, 0, 0]} w={3.4} d={1.5} className={styles.shadow} />
      <Block at={[0, 0, 0.25]} size={[2.3, 1.3, 1.6]} tone="white" />
      <Block at={[2.3, 0, 0.25]} size={[0.8, 1.3, 1.05]} tone="violet" />
      <Front at={[2.45, 1.31, 0.75]} w={0.5} h={0.4} className={styles.pane} />
      <Side at={[3.11, 0.15, 0.72]} d={1} h={0.45} className={styles.pane} />
      <Front at={[0.35, 1.31, 0.8]} w={1.5} h={0.4} className={styles.accent} />
      {[0.55, 2.55].map(x => {
        const { x: cx, y: cy } = toPixels([x, 1.33, 0.25])
        return <circle key={x} className={styles.wheel} cx={cx} cy={cy} r="7.5" />
      })}
    </>
  )
}

/** The home of the customer. */
export function Home() {
  const [w, d, h] = [3.2, 2.9, 1.8]
  return (
    <>
      <Block at={[-0.5, -0.5, -0.12]} size={[4.4, 4.4, 0.12]} tone="slab" />
      <Block at={[0, 0, 0]} size={[w, d, h]} tone="white" />
      <Front at={[0.4, d + 0.01, 0]} w={0.75} h={1.3} className={styles.door} />
      <Front at={[1.7, d + 0.01, 0.6]} w={1} h={0.75} className={styles.pane} />
      <Side at={[w + 0.01, 0.9, 0.6]} d={1.1} h={0.75} className={styles.pane} />
      <Face className={styles.gable} points={[[w, 0, h], [w, d, h], [w, d / 2, h + 1.4]]} />
      <Face className={styles.roof} points={[[-0.2, d + 0.3, h - 0.2], [w + 0.2, d + 0.3, h - 0.2], [w + 0.2, d / 2, h + 1.45], [-0.2, d / 2, h + 1.45]]} />
    </>
  )
}

/** The office for the accounts: an invoice with a tick, and Odoo's blocks. */
export function Accounts() {
  return (
    <>
      <Block at={[-0.4, -0.4, -0.12]} size={[6, 5.8, 0.12]} tone="slab" />
      <Block at={[0, 0, 0]} size={[5, 3, 2.2]} tone="blueTint" />
      <Block at={[-0.1, -0.1, 2.2]} size={[5.2, 3.2, 0.25]} tone="blue" />
      <SideWindows at={[5.01, 0.3, 0.7]} d={2.4} count={3} h={0.9} />
      <Windows at={[3.2, 3.01, 0.7]} w={1.6} count={2} h={0.9} />
      <Block at={[0.4, 3.4, 0]} size={[2.7, 0.2, 3.1]} tone="white" />
      <Front at={[0.4, 3.61, 0]} w={2.7} h={3.1} className={styles.screen} />
      <Front at={[0.65, 3.62, 2.5]} w={1.1} h={0.3} className={styles.accent} />
      <Front at={[2.3, 3.62, 2.4]} w={0.5} h={0.5} className={styles.frame} />
      {[2, 1.7, 1.4].map((z, i) => (
        <Front key={z} at={[0.65, 3.62, z]} w={i === 1 ? 1.5 : 2.1} h={0.13} className={styles.accentLight} />
      ))}
      <Line points={[[1.9, 3.62, 0.68], [2.1, 3.62, 0.5], [2.5, 3.62, 0.85]]} className={styles.tick} />
      <Block at={[3.3, 4.1, 0]} size={[0.62, 0.62, 0.5]} tone="violet" />
      <Block at={[4, 4.1, 0]} size={[0.62, 0.62, 0.75]} tone="white" />
      <Block at={[4.7, 4.1, 0]} size={[0.62, 0.62, 1]} tone="blue" />
    </>
  )
}

/** The office of Rishvi, with code on its front. */
export function Office() {
  const code = [
    { x: 0.7, w: 1.5, className: styles.accentLight },
    { x: 1.1, w: 2, className: styles.accentBlue },
    { x: 1.1, w: 1.1, className: styles.accent },
    { x: 0.7, w: 0.8, className: styles.accentLight },
  ]
  return (
    <>
      <Block at={[-0.4, -0.4, -0.12]} size={[6.2, 5.8, 0.12]} tone="slab" />
      <Block at={[0, 0, 0]} size={[5.2, 3.6, 3]} tone="white" />
      <Block at={[-0.1, -0.1, 3]} size={[5.4, 3.8, 0.25]} tone="violet" />
      <SideWindows at={[5.21, 0.3, 0.6]} d={3} count={3} h={0.8} />
      <SideWindows at={[5.21, 0.3, 1.8]} d={3} count={3} h={0.8} />
      <Front at={[0.4, 3.61, 0.75]} w={4.4} h={1.9} className={styles.codeScreen} />
      {code.map(({ x, w, className }, i) => (
        <Front key={i} at={[x, 3.62, 2.2 - i * 0.4]} w={w} h={0.17} className={className} />
      ))}
      {[0.8, 2.6].map(x => (
        <g key={x}>
          <Block at={[x, 4.3, 0]} size={[1.1, 0.8, 0.5]} tone="violetTint" />
          <Block at={[x + 0.15, 4.4, 0.5]} size={[0.8, 0.1, 0.55]} tone="violet" />
        </g>
      ))}
    </>
  )
}

/** The studio for websites: a browser window with a shop page. */
export function Studio() {
  return (
    <>
      <Block at={[-0.4, -0.4, -0.12]} size={[6, 5.4, 0.12]} tone="slab" />
      <Block at={[0, 0, 0]} size={[5, 3.6, 2.7]} tone="white" />
      <Block at={[-0.1, -0.1, 2.7]} size={[5.2, 3.8, 0.25]} tone="blue" />
      <SideWindows at={[5.01, 0.3, 0.7]} d={3} count={3} h={1.1} />
      <Front at={[0.35, 3.61, 0.35]} w={4.3} h={2.1} className={styles.frame} />
      <Front at={[0.45, 3.62, 0.45]} w={4.1} h={1.65} className={styles.screen} />
      {[0.55, 0.85, 1.15].map(x => (
        <Front key={x} at={[x, 3.62, 2.2]} w={0.17} h={0.15} className={styles.screen} />
      ))}
      <Front at={[0.65, 3.63, 1.45]} w={3.7} h={0.5} className={styles.accent} />
      {[0.65, 1.95, 3.25].map(x => (
        <Front key={x} at={[x, 3.63, 0.65]} w={1.1} h={0.6} className={styles.accentBlue} />
      ))}
    </>
  )
}

/** The office for marketing: a chart that grows. */
export function Marketing() {
  return (
    <>
      <Block at={[-0.4, -0.4, -0.12]} size={[6, 5.4, 0.12]} tone="slab" />
      <Block at={[0, 0, 0]} size={[5, 2.6, 2.4]} tone="white" />
      <Block at={[-0.1, -0.1, 2.4]} size={[5.2, 2.8, 0.25]} tone="violet" />
      <SideWindows at={[5.01, 0.3, 0.7]} d={2} count={2} h={1} />
      <Windows at={[0.3, 2.61, 1.2]} w={4.4} count={4} h={0.7} />
      {[0.5, 0.95, 1.4, 2].map((h, i) => (
        <Block key={h} at={[0.5 + i * 1.1, 3.5, 0]} size={[0.7, 0.7, h]} tone={i % 2 ? 'violet' : 'blue'} />
      ))}
    </>
  )
}

/** A lane from one place to the next, straight along x or y. */
export function Lane({ from: [x, y], to: [a, b] }: { from: Place; to: Place }) {
  const along = y === b
  const [left, back] = [Math.min(x, a), Math.min(y, b)]
  const length = Math.abs(along ? a - x : b - y)
  return (
    <>
      <Flat at={[left - 0.35, back - 0.35, -0.1]} w={along ? length + 0.7 : 0.7} d={along ? 0.7 : length + 0.7} className={styles.lane} />
      <Flat at={[left, back, -0.1]} w={along ? length : 0.07} d={along ? 0.07 : length} className={styles.laneLine} />
    </>
  )
}

/** Shows which way a lane goes. */
export function Arrow({ at: [x, y], to }: { at: Place; to: Direction }) {
  const points: Record<Direction, readonly Place[]> = {
    x: [[x, y - 0.5], [x + 0.85, y], [x, y + 0.5]],
    y: [[x - 0.5, y], [x, y + 0.85], [x + 0.5, y]],
    '-y': [[x - 0.5, y], [x, y - 0.85], [x + 0.5, y]],
  }
  return <Face className={styles.arrow} points={points[to]} />
}
