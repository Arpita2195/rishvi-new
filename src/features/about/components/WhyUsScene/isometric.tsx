import styles from './WhyUsScene.module.css'

/** One floor unit in SVG pixels. */
const UNIT = 30
const COS = 0.866

/** A position on a platform: x runs down to the right, y down to the left, z up. */
export type Point = readonly [x: number, y: number, z?: number]

/** Turns a position into SVG pixels, measured from the platform's back corner. */
export function toPixels([x, y, z = 0]: Point) {
  return { x: (x - y) * COS * UNIT, y: (x + y) * 0.5 * UNIT - z * UNIT }
}

/** SVG "x,y" pairs, for the points of a polygon or polyline. */
export function toPoints(points: readonly Point[]): string {
  return points
    .map((point) => {
      const { x, y } = toPixels(point)
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
}

/** An SVG translate to a position. */
export function moveTo(point: Point): string {
  const { x, y } = toPixels(point)
  return `translate(${x.toFixed(1)} ${y.toFixed(1)})`
}

interface FaceProps {
  points: readonly Point[]
  className?: string
}

export function Face({ points, className }: FaceProps) {
  return <polygon points={toPoints(points)} className={className} />
}

interface BoxProps {
  at: readonly [x: number, y: number, z: number]
  size: readonly [width: number, depth: number, height: number]
  /** A class that sets the colours of the three visible faces. */
  tone: string | undefined
}

export function Box({ at: [x, y, z], size: [w, d, h], tone }: BoxProps) {
  const [x2, y2, z2] = [x + w, y + d, z + h]
  return (
    <g className={tone}>
      <Face className={styles.left} points={[[x, y2, z], [x2, y2, z], [x2, y2, z2], [x, y2, z2]]} />
      <Face className={styles.right} points={[[x2, y, z], [x2, y2, z], [x2, y2, z2], [x2, y, z2]]} />
      <Face className={styles.top} points={[[x, y, z2], [x2, y, z2], [x2, y2, z2], [x, y2, z2]]} />
    </g>
  )
}

interface DiscProps {
  /** Centre of the disc, on a wall that faces down to the left. */
  at: readonly [x: number, y: number, z: number]
  radius: number
  className?: string
}

const DISC_STEPS = Array.from({ length: 28 }, (_, i) => (i / 28) * Math.PI * 2)

export function Disc({ at: [x, y, z], radius, className }: DiscProps) {
  return (
    <Face
      className={className}
      points={DISC_STEPS.map((a) => [x + Math.cos(a) * radius, y, z + Math.sin(a) * radius] as const)}
    />
  )
}

interface PanelProps {
  at: readonly [x: number, y: number, z: number]
  width: number
  height: number
}

/** A screen standing up, facing down to the left. Draw on it at y + 0.16. */
export function Panel({ at: [x, y, z], width, height }: PanelProps) {
  const front = y + 0.16
  const edge = 0.14
  return (
    <>
      <Box at={[x + width * 0.2, y, 0]} size={[0.14, 0.14, z]} tone={styles.navy} />
      <Box at={[x + width * 0.75, y, 0]} size={[0.14, 0.14, z]} tone={styles.navy} />
      <Box at={[x, y, z]} size={[width, 0.16, height]} tone={styles.navy} />
      <Face
        className={styles.screen}
        points={[
          [x + edge, front, z + edge],
          [x + width - edge, front, z + edge],
          [x + width - edge, front, z + height - edge],
          [x + edge, front, z + height - edge],
        ]}
      />
    </>
  )
}

/** A simple figure standing at a position. */
export function Person({ at, tone }: { at: Point; tone: string | undefined }) {
  return (
    <g transform={moveTo(at)} className={tone}>
      <ellipse cx="0" cy="0" rx="13" ry="6.5" className={styles.contact} />
      <path className={styles.left} d="M-10 -1 C-10 -20 -9 -33 0 -33 C9 -33 10 -20 10 -1 C6 4 -6 4 -10 -1Z" />
      <path className={styles.right} d="M2 -33 C9 -32 10 -20 10 -1 C8 2 5 3 2 3 C5 -8 5 -22 2 -33Z" />
      <circle cx="0" cy="-41" r="8.5" className={styles.head} />
    </g>
  )
}
