import { cx } from '@/shared/lib/cx'
import { Box, Face, moveTo, toPixels } from '@/shared/components/ui/Isometric'
import styles from './City.module.css'

export type Spot = readonly [x: number, y: number, z: number]
type Size = readonly [w: number, d: number, h: number]
export type Tone = 'white' | 'violet' | 'blue' | 'navy' | 'violetTint' | 'blueTint' | 'slab' | 'parcel' | 'glass' | 'leaf'

export const Block = ({ at, size, tone }: { at: Spot; size: Size; tone: Tone }) => <Box at={at} size={size} tone={styles[tone]} />

/** A flat shape on a wall that faces down to the left. */
export const Front = ({ at: [x, y, z], w, h, className }: { at: Spot; w: number; h: number; className?: string }) => (
  <Face className={className} points={[[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]]} />
)

/** A flat shape on a wall that faces down to the right. */
export const Side = ({ at: [x, y, z], d, h, className }: { at: Spot; d: number; h: number; className?: string }) => (
  <Face className={className} points={[[x, y, z], [x, y + d, z], [x, y + d, z + h], [x, y, z + h]]} />
)

export const Flat = ({ at: [x, y, z], w, d, className }: { at: Spot; w: number; d: number; className?: string }) => (
  <Face className={className} points={[[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]]} />
)

interface HouseProps {
  at: readonly [x: number, y: number]
  size: Size
  z?: number
  tone?: Tone
  roof?: Tone
  /** Windows in a row on the left and on the right wall. */
  panes?: readonly [front: number, side: number]
  floor?: number
}

/** A building with rows of windows; some of them are lit. */
export function Building({ at: [x, y], size: [w, d, h], z = 0, tone = 'white', roof, panes: [front, side] = [3, 3], floor = 0.95 }: HouseProps) {
  const floors = Array.from({ length: Math.max(1, Math.floor((h - 0.25) / floor)) }, (_, i) => z + 0.3 + i * floor)
  const pane = (i: number, row: number) => ((i * 5 + row * 3) % 4 === 0 ? styles.paneLit : (i + row) % 3 === 0 ? styles.paneDark : styles.pane)
  const list = (count: number) => Array.from({ length: count }, (_, i) => i)
  return (
    <>
      <Block at={[x, y, z]} size={[w, d, h]} tone={tone} />
      {floors.map((level, row) => (
        <g key={level}>
          {list(front).map(i => (
            <Front key={i} at={[x + 0.25 + (i * (w - 0.25)) / front, y + d, level]} w={(w - 0.25) / front - 0.25} h={floor * 0.6} className={pane(i, row)} />
          ))}
          {list(side).map(i => (
            <Side key={i} at={[x + w, y + 0.25 + (i * (d - 0.25)) / side, level]} d={(d - 0.25) / side - 0.25} h={floor * 0.6} className={pane(i + 1, row)} />
          ))}
        </g>
      ))}
      {roof && <Block at={[x - 0.1, y - 0.1, z + h]} size={[w + 0.2, d + 0.2, 0.22]} tone={roof} />}
    </>
  )
}

/** A round tree. */
export function Tree({ at: [x, y], big }: { at: readonly [number, number]; big?: boolean }) {
  const r = big ? 17 : 12.5
  return (
    <g transform={moveTo([x, y])}>
      <ellipse className={styles.shade} rx={r * 0.9} ry={r * 0.42} />
      <path className={styles.trunk} d={`M0 0V${-r}`} />
      <circle className={styles.leafDark} cy={-r * 1.75} r={r} />
      <path className={styles.leafLight} d={`M${-r} ${-r * 1.75}A${r} ${r} 0 0 1 ${r * 0.5} ${-r * 2.6}A${r * 1.3} ${r * 1.3} 0 0 0 ${-r} ${-r * 1.75}Z`} />
    </g>
  )
}

/** A home with a gable roof. */
export function Home({ at: [x, y], blue }: { at: readonly [number, number]; blue?: boolean }) {
  const [w, d, h] = [2.1, 1.9, 1.3]
  return (
    <>
      <Block at={[x, y, 0]} size={[w, d, h]} tone="white" />
      <Front at={[x + 0.25, y + d, 0]} w={0.5} h={0.95} className={styles.violetFill} />
      <Front at={[x + 1.1, y + d, 0.45]} w={0.65} h={0.5} className={styles.paneLit} />
      <Side at={[x + w, y + 0.55, 0.45]} d={0.75} h={0.5} className={styles.pane} />
      <g className={blue ? styles.blue : styles.violet}>
        <Face className={styles.gable} points={[[x + w, y, h], [x + w, y + d, h], [x + w, y + d / 2, h + 1]]} />
        <Face className={styles.roofLeft} points={[[x - 0.15, y + d + 0.2, h - 0.15], [x + w + 0.15, y + d + 0.2, h - 0.15], [x + w + 0.15, y + d / 2, h + 1.05], [x - 0.15, y + d / 2, h + 1.05]]} />
      </g>
    </>
  )
}

/** A striped awning over a shop front. */
export function Awning({ at: [x, y, z], w, blue }: { at: Spot; w: number; blue?: boolean }) {
  const count = 5
  const step = w / count
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const a = x + i * step
        return (
          <g key={i} className={i % 2 ? styles.white : blue ? styles.blue : styles.violet}>
            <Face className={styles.top} points={[[a, y, z + 0.5], [a + step, y, z + 0.5], [a + step, y + 0.75, z], [a, y + 0.75, z]]} />
            <Face className={styles.left} points={[[a, y + 0.75, z], [a + step, y + 0.75, z], [a + step, y + 0.75, z - 0.2], [a, y + 0.75, z - 0.2]]} />
          </g>
        )
      })}
    </>
  )
}

/** A parcel with a strip of tape. */
export function Parcel({ at: [x, y, z], s = 0.8 }: { at: Spot; s?: number }) {
  return (
    <>
      <Block at={[x, y, z]} size={[s, s, s * 0.85]} tone="parcel" />
      <Flat at={[x + s * 0.4, y, z + s * 0.85]} w={s * 0.2} d={s} className={styles.tape} />
      <Front at={[x + s * 0.4, y + s, z + s * 0.5]} w={s * 0.2} h={s * 0.35} className={styles.tape} />
    </>
  )
}

/** A delivery van that drives along x; `back` drives the other way. */
export function Van({ blue, back }: { blue?: boolean; back?: boolean }) {
  const cab = back ? 0 : 1.75
  return (
    <>
      <Flat at={[-0.1, 0, 0]} w={2.6} d={1.05} className={styles.shade} />
      <Block at={[back ? 0.6 : 0, 0, 0.2]} size={[1.75, 0.9, 1.15]} tone={blue ? 'blue' : 'white'} />
      <Block at={[cab, 0, 0.2]} size={[0.6, 0.9, 0.75]} tone={blue ? 'white' : 'violet'} />
      <Front at={[cab + 0.12, 0.905, 0.55]} w={0.36} h={0.3} className={styles.pane} />
      {!back && <Side at={[2.355, 0.12, 0.52]} d={0.66} h={0.32} className={styles.pane} />}
      <Front at={[(back ? 0.6 : 0) + 0.35, 0.905, 0.6]} w={0.9} h={0.28} className={blue ? styles.whiteFill : styles.violetFill} />
      {[0.45, 1.85].map(x => {
        const p = toPixels([x, 0.92, 0.2])
        return <circle key={x} className={styles.wheel} cx={p.x} cy={p.y} r="5.2" />
      })}
    </>
  )
}

/** Somebody from far away. */
export function Person({ at: [x, y], coat }: { at: readonly [number, number]; coat: 'violet' | 'blue' | 'navy' }) {
  return (
    <g transform={`${moveTo([x, y])} scale(0.62)`}>
      <ellipse className={styles.shade} rx="11" ry="5" />
      <path className={styles.trouser} d="M-5 0V-13H5V0H1.2V-9H-1.2V0Z" />
      <path className={cx(styles.coat, styles[`${coat}Fill`])} d="M-8 -11V-25C-8 -33 8 -33 8 -25V-11Z" />
      <circle className={styles.skin} cy="-36" r="7" />
      <path className={styles.hair} d="M-7.2 -36C-8 -46 8 -46 7.2 -36C4 -40 -3 -40 -7.2 -36Z" />
    </g>
  )
}
