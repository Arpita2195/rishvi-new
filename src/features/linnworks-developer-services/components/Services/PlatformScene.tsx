import type { LucideIcon } from 'lucide-react'
import { Box, Face, moveTo, toPixels, toPoints, type Point } from '@/shared/components/ui/Isometric'
import { cx } from '@/shared/lib/cx'
import { EDGE, leaderPath } from './leader'
import styles from './PlatformScene.module.css'

/** Sizes in floor units: a block, the distance from one to the next, and the platform around them. */
const BLOCK = 2.2
const PITCH = 2.52
const HEIGHT = 1.7
const MARGIN = 0.62
const THICK = 0.42

const WIDTH = PITCH + BLOCK
const DEPTH = 2 * PITCH + BLOCK

/** Moves the middle of the drawing to 0,0. */
const middle = toPixels([WIDTH / 2, DEPTH / 2, 0.55])

/**
 * Where the line of each service ends on its block, and where it bends.
 * Odd services stand on the left with the back row, even ones on the right with the front row.
 * The points are chosen so that no line crosses another line or block.
 */
const leaders: { end: Point; bend: number }[] = [
  { end: [0.3, 1.1, HEIGHT], bend: -150 },
  { end: [PITCH + 1.1, 0.3, HEIGHT], bend: 166 },
  { end: [0.3, PITCH + 1.1, HEIGHT], bend: -152 },
  { end: [WIDTH, PITCH + 1.1, 0.34], bend: 168 },
  { end: [1.1, DEPTH, 0.85], bend: -172 },
  { end: [WIDTH, 2 * PITCH + 1.1, 0.34], bend: 172 },
]

function Block({ index, icon: Icon }: { index: number; icon: LucideIcon }) {
  const x = (index % 2) * PITCH
  const y = Math.floor(index / 2) * PITCH
  const [x2, y2] = [x + BLOCK, y + BLOCK]
  const spread = 0.16
  return (
    <g>
      <g data-motion="contact">
        <Face
          className={styles.contact}
          points={[
            [x - spread, y - spread],
            [x2 + spread, y - spread],
            [x2 + spread, y2 + spread],
            [x - spread, y2 + spread],
          ]}
        />
      </g>
      <g data-motion="block" data-service={index}>
        <g className={styles.lift}>
          <Box at={[x, y, 0]} size={[BLOCK, BLOCK, HEIGHT]} tone={cx(styles.box, styles[`tone${index}`])} />
          <polyline className={styles.edge} points={toPoints([[x, y2, HEIGHT], [x2, y2, HEIGHT], [x2, y, HEIGHT]])} />
          <polyline className={styles.corner} points={toPoints([[x2, y2, HEIGHT], [x2, y2, 0]])} />
          {/* Lies on the top face */}
          <g transform={moveTo([x + BLOCK / 2, y + BLOCK / 2, HEIGHT])}>
            <g transform="matrix(0.866 0.5 -0.866 0.5 0 0)">
              <Icon className={styles.icon} x={-18} y={-18} size={36} strokeWidth={1.7} />
            </g>
          </g>
        </g>
        {/* Keeps the pointer on the block while it is lifted */}
        <Face
          className={styles.touch}
          points={[[x, y, HEIGHT], [x2, y, HEIGHT], [x2, y, 0], [x2, y2, 0], [x, y2, 0], [x, y2, HEIGHT]]}
        />
      </g>
    </g>
  )
}

/** Six blocks on one platform, each joined to its service by a thin line. */
export function PlatformScene({ icons }: { icons: readonly LucideIcon[] }) {
  const near = -MARGIN
  const right = WIDTH + MARGIN
  const front = DEPTH + MARGIN
  const tiles = Array.from({ length: 5 }, (_, i) => ((i + 1) * (WIDTH + 2 * MARGIN)) / 6 - MARGIN)
  const rows = Array.from({ length: 8 }, (_, i) => ((i + 1) * (DEPTH + 2 * MARGIN)) / 9 - MARGIN)

  return (
    <svg
      className={styles.scene}
      viewBox={`${-EDGE} -190 ${2 * EDGE} 380`}
      data-motion="scene"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="platform-ground-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6b3fd6" stopOpacity="0.18" />
          <stop offset="65%" stopColor="#6b3fd6" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#6b3fd6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={`translate(${(-middle.x).toFixed(1)} ${(-middle.y).toFixed(1)})`}>
        <ellipse
          cx={toPixels([WIDTH / 2, DEPTH / 2, -1]).x}
          cy={toPixels([WIDTH / 2, DEPTH / 2, -1]).y}
          rx="185"
          ry="118"
          fill="url(#platform-ground-glow)"
        />
        <Box
          at={[near, near, -THICK]}
          size={[right - near, front - near, THICK]}
          tone={styles.platform}
        />
        {tiles.map(x => (
          <polyline key={x} className={styles.grid} points={toPoints([[x, near], [x, front]])} />
        ))}
        {rows.map(y => (
          <polyline key={y} className={styles.grid} points={toPoints([[near, y], [right, y]])} />
        ))}
        {/* Their order is back to front, so nearer blocks cover the ones behind them */}
        {icons.map((icon, index) => (
          <Block key={index} index={index} icon={icon} />
        ))}
      </g>

      <g className={styles.leaders}>
        {leaders.map(({ end, bend }, index) => {
          const pixel = toPixels(end)
          const to = { x: pixel.x - middle.x, y: pixel.y - middle.y }
          const from = { x: index % 2 ? EDGE : -EDGE, y: (Math.floor(index / 2) - 1) * 140 }
          return (
            <g key={bend} data-service={index}>
              {/* ServicesMotion moves the start to the exact middle of the icon */}
              <path
                className={styles.leader}
                data-motion="leader"
                data-bend={bend}
                data-x={to.x}
                data-y={to.y}
                d={leaderPath(from, bend, to)}
                pathLength={1}
              />
              <circle className={styles.dot} data-motion="dot" cx={to.x.toFixed(1)} cy={to.y.toFixed(1)} r="4" />
            </g>
          )
        })}
      </g>
    </svg>
  )
}
