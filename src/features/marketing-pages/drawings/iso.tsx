import type { ReactNode } from 'react'
import { Box, Face, moveTo, toPixels, type Point } from '@/shared/components/ui/Isometric'
import { drawingStyles as styles } from '@/shared/components/ui/FlatDrawing'

type Spot = readonly [x: number, y: number, z: number]
type Size = readonly [width: number, depth: number, height: number]

export const tones = {
  violet: styles.toneViolet,
  blue: styles.toneBlue,
  white: styles.toneWhite,
  navy: styles.toneNavy,
  violetTint: styles.toneViolet2,
  blueTint: styles.toneBlue2,
  floor: styles.toneFloor,
} as const

export type Tone = keyof typeof tones

export const Block = ({ at, size, tone }: { at: Spot; size: Size; tone: Tone }) => (
  <Box at={at} size={size} tone={tones[tone]} />
)

/** A flat shape on a wall that faces down to the left. */
export function Front({ at: [x, y, z], w, h, className }: { at: Spot; w: number; h: number; className?: string }) {
  return <Face className={className} points={[[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]]} />
}

/** A flat shape on a wall that faces down to the right. */
export function Side({ at: [x, y, z], d, h, className }: { at: Spot; d: number; h: number; className?: string }) {
  return <Face className={className} points={[[x, y, z], [x, y + d, z], [x, y + d, z + h], [x, y, z + h]]} />
}

/** A flat shape that lies down. */
export function Flat({ at: [x, y, z], w, d, className }: { at: Spot; w: number; d: number; className?: string }) {
  return <Face className={className} points={[[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]]} />
}

/** A path through positions, for lines that draw themselves. */
export function toPath(points: readonly Point[]): string {
  return points
    .map((point, i) => {
      const { x, y } = toPixels(point)
      return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join('')
}

/** Comes down to its place at a moment of the drawing's time (0 to 1). */
export function Drop({ at, from = -40, children }: { at: number; from?: number; children: ReactNode }) {
  return (
    <g data-build="move" data-y={from} data-at={at} data-span="0.22">
      <g data-build="pop" data-at={at} data-span="0.14">
        {children}
      </g>
    </g>
  )
}

/** The floor of a drawing with its shadow. */
export function Floor({ size: [w, d] }: { size: readonly [number, number] }) {
  return (
    <>
      <g transform="translate(0 16)">
        <Flat at={[0, 0, -0.35]} w={w} d={d} className={styles.shadow} />
      </g>
      <Block at={[0, 0, -0.35]} size={[w, d, 0.35]} tone="floor" />
    </>
  )
}

const stripes = ['violet', 'white', 'violet', 'white', 'violet', 'white', 'violet'] as const
const blueStripes = ['blue', 'white', 'blue', 'white', 'blue', 'white', 'blue'] as const

/** A striped awning over a shop front. */
export function Awning({ at: [x, y, z], w, d = 1, h = 0.8, blue }: { at: Spot; w: number; d?: number; h?: number; blue?: boolean }) {
  const colours = blue ? blueStripes : stripes
  const step = w / colours.length
  return (
    <>
      <Face className={styles.awningEnd} points={[[x + w, y, z], [x + w, y, z + h], [x + w, y + d, z]]} />
      {colours.map((colour, i) => {
        const a = x + i * step
        return (
          <g key={i} className={tones[colour]}>
            <Face className={styles.slope} points={[[a, y, z + h], [a + step, y, z + h], [a + step, y + d, z], [a, y + d, z]]} />
            <Face className={styles.hem} points={[[a, y + d, z], [a + step, y + d, z], [a + step, y + d, z - 0.28], [a, y + d, z - 0.28]]} />
          </g>
        )
      })}
    </>
  )
}

/** A screen or page that stands up and faces down to the left. Its content lies on y + 0.2. */
export function Screen({ at: [x, y, z], w, h, bar = true }: { at: Spot; w: number; h: number; bar?: boolean }) {
  const front = y + 0.2
  return (
    <>
      <Block at={[x, y, z]} size={[w, 0.2, h]} tone="navy" />
      <Front at={[x + 0.14, front, z + 0.14]} w={w - 0.28} h={h - (bar ? 0.66 : 0.28)} className={styles.white} />
      {bar &&
        [0.35, 0.65, 0.95].map(dot => (
          <Front key={dot} at={[x + dot, front, z + h - 0.36]} w={0.16} h={0.16} className={styles.dot} />
        ))}
    </>
  )
}

/** A phone that stands up and faces down to the left. */
export const Phone = ({ at, w = 1.7, h = 3.2 }: { at: Spot; w?: number; h?: number }) => (
  <Screen at={at} w={w} h={h} bar={false} />
)

/** A round mark with a tick. */
export function TickMark({ at, spot, r = 17 }: { at: number; spot: Point; r?: number }) {
  return (
    <g transform={moveTo(spot)}>
      <g data-build="pop" data-at={at} data-span="0.12">
        <circle r={r} className={styles.mark} />
        <path d={`M${-r * 0.4} 0L${-r * 0.08} ${r * 0.32}L${r * 0.44} ${-r * 0.3}`} className={styles.markTick} />
      </g>
    </g>
  )
}
