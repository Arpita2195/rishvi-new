import styles from './Isometric.module.css'

/** One floor unit in SVG pixels. */
const UNIT = 30
const COS = 0.866

/** A position in the drawing: x runs down to the right, y down to the left, z up. */
export type Point = readonly [x: number, y: number, z?: number]

/** Turns a position into SVG pixels, measured from the back corner. */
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
  /** A class that sets --box-top, --box-left and --box-right, the colours of the visible faces. */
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
