import type { ReactNode } from 'react'
import { Box, Face, moveTo, toPoints, type Point } from '@/shared/components/ui/Isometric'
import styles from './Stations.module.css'

export type Spot = readonly [x: number, y: number, z: number]
type Size = readonly [w: number, d: number, h: number]
export type Tone = 'white' | 'violet' | 'blue' | 'navy' | 'violetTint' | 'blueTint' | 'slab' | 'parcel'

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

/** A line; one that can draw itself says so in `act`. */
export const Line = ({ points, className, act }: { points: readonly Point[]; className?: string; act?: 'draw' }) => (
  <polyline points={toPoints(points)} className={className} pathLength={act && 1} data-act={act} />
)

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

interface ScreenProps {
  /** The lower left corner of its glass, on the wall that faces down to the left. */
  at: Spot
  w: number
  h: number
  dark?: boolean
  /** Drawn on the glass, measured from the corner: x to the right, z up. */
  children: ReactNode
}

/** A large screen that stands upright. */
export function Screen({ at: [x, y, z], w, h, dark, children }: ScreenProps) {
  return (
    <>
      <Block at={[x - 0.16, y - 0.3, z - 0.16]} size={[w + 0.32, 0.3, h + 0.32]} tone={dark ? 'navy' : 'violet'} />
      <Front at={[x, y, z]} w={w} h={h} className={dark ? styles.codeFill : styles.glassFill} />
      <g transform={moveTo([x, y, z])}>{children}</g>
    </>
  )
}

/** The lower half of a laptop, in front of its screen. */
export function Keyboard({ at: [x, y], w, dark }: { at: readonly [number, number]; w: number; dark?: boolean }) {
  return (
    <>
      <Block at={[x, y, 0]} size={[w, 2.9, 0.22]} tone={dark ? 'navy' : 'white'} />
      {[0, 1, 2].map(row => (
        <Flat key={row} at={[x + 0.35, y + 0.35 + row * 0.42, 0.23]} w={w - 0.7} d={0.3} className={dark ? styles.keyDark : styles.violetTintFill} />
      ))}
      <Flat at={[x + w / 2 - 0.8, y + 1.8, 0.23]} w={1.6} d={0.8} className={dark ? styles.keyDark : styles.violetTintFill} />
    </>
  )
}

/** A rack with shelves full of parcels. */
export function Rack({ at: [x, y], w = 6.4, levels = 3 }: { at: readonly [number, number]; w?: number; levels?: number }) {
  const depth = 1.4
  const step = 1.08
  const places = Math.floor((w - 0.3) / 1.02)
  return (
    <>
      <Block at={[x, y, 0]} size={[0.14, 0.14, levels * step + 0.12]} tone="violet" />
      {Array.from({ length: levels }, (_, level) => (
        <g key={level}>
          <Block at={[x, y, level * step]} size={[w, depth, 0.12]} tone="violet" />
          {Array.from({ length: places }, (_, i) =>
            (i * 3 + level * 2) % 7 === 5 ? null : (
              <Parcel key={i} at={[x + 0.28 + i * 1.02, y + 0.35, level * step + 0.12]} s={(i + level) % 3 === 0 ? 0.68 : 0.84} />
            ),
          )}
        </g>
      ))}
      <Block at={[x, y, levels * step]} size={[w, depth, 0.12]} tone="violet" />
      {[x, x + w - 0.14].map(post => (
        <Block key={post} at={[post, y + depth - 0.14, 0]} size={[0.14, 0.14, levels * step + 0.12]} tone="violet" />
      ))}
    </>
  )
}
