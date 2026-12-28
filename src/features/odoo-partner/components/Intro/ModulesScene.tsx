import { Factory, Package, ReceiptText, ShoppingCart, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Portrait } from '@/shared/components/ui/People'
import { Box, Face, moveTo, toPixels, toPoints, type Point } from '@/shared/components/ui/Isometric'
import styles from './ModulesScene.module.css'

/** In floor units: the platform is SIZE wide and made of four modules around the middle one. */
const LONG = 4.4
const SHORT = 2.6
const SIZE = LONG + SHORT
const THICK = 0.34
/** How far the modules are apart at the start, in pixels along the floor. */
const APART = { x: 62, y: 36 }

interface ModuleProps {
  at: readonly [x: number, y: number]
  size: readonly [width: number, depth: number]
  /** The direction it comes from, on the screen. */
  from: readonly [x: -1 | 1, y: -1 | 1]
  tone: string | undefined
  children: ReactNode
}

/** A floor plate that slides to its place, with the things that stand on it. */
function Module({ at: [x, y], size: [w, d], from, tone, children }: ModuleProps) {
  return (
    <g data-build="move" data-x={from[0] * APART.x} data-y={from[1] * APART.y} data-at="0.05" data-span="0.5">
      <Box at={[x + 0.03, y + 0.03, 0]} size={[w - 0.06, d - 0.06, THICK]} tone={tone} />
      {children}
    </g>
  )
}

/** Something that grows out of the floor. */
function Grow({ at, children }: { at: number; children: ReactNode }) {
  return (
    <g data-build="grow" data-at={at.toFixed(2)} data-span="0.2">
      {children}
    </g>
  )
}

const CARTON = 0.92

function Carton({ at: [x, y, z] }: { at: readonly [number, number, number] }) {
  const top = z + CARTON
  const [a, b] = [x + CARTON * 0.38, x + CARTON * 0.62]
  return (
    <g>
      <Box at={[x, y, z]} size={[CARTON, CARTON, CARTON]} tone={styles.carton} />
      <Face className={styles.tape} points={[[a, y, top], [b, y, top], [b, y + CARTON, top], [a, y + CARTON, top]]} />
      <Face
        className={styles.tape}
        points={[
          [a, y + CARTON, top],
          [b, y + CARTON, top],
          [b, y + CARTON, top - 0.3],
          [a, y + CARTON, top - 0.3],
        ]}
      />
    </g>
  )
}

/** A pile of coins; a circle on the floor is an ellipse on the screen. */
function Coins({ at, count }: { at: Point; count: number }) {
  return (
    <g transform={moveTo(at)}>
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`translate(0 ${-i * 6})`}>
          <path className={styles.coinSide} d="M-16.5 -5V0A16.5 9.5 0 0 0 16.5 0V-5Z" />
          <ellipse className={styles.coin} cy="-5" rx="16.5" ry="9.5" />
        </g>
      ))}
    </g>
  )
}

const badges: { icon: LucideIcon; x: number; y: number; at: number }[] = [
  { icon: ShoppingCart, x: 124, y: -28, at: 0.42 },
  { icon: ReceiptText, x: 206, y: 66, at: 0.5 },
  { icon: Factory, x: -206, y: 84, at: 0.46 },
  { icon: Package, x: 128, y: 206, at: 0.54 },
]

/** Sales, accounts, manufacturing and stock slide together around the customer into one platform. */
export function ModulesScene() {
  const middle = toPixels([SIZE / 2, SIZE / 2, 1.5])
  return (
    <svg className={styles.scene} viewBox="-250 -62 500 320" focusable="false">
      <defs>
        <linearGradient id="modules-edge" gradientUnits="userSpaceOnUse" x1="-182" y1="0" x2="182" y2="0">
          <stop className={styles.from} />
          <stop className={styles.to} offset="1" />
        </linearGradient>
      </defs>
      <ellipse className={styles.ground} cx="0" cy="126" rx="238" ry="122" />

      {/* From back to front, so nearer parts cover the ones behind them */}
      <Module at={[0, 0]} size={[LONG, SHORT]} from={[1, -1]} tone={styles.sales}>
        {[0.8, 1.25, 1.8, 2.5].map((height, i) => (
          <Grow key={height} at={0.22 + i * 0.05}>
            <Box at={[1.2 + i * 0.8, 0.7, THICK]} size={[0.56, 0.56, height]} tone={i % 2 ? styles.blue : styles.violet} />
          </Grow>
        ))}
      </Module>

      <Grow at={0.48}>
        <Box at={[SHORT + 0.04, SHORT + 0.04, 0]} size={[1.72, 1.72, 1.1]} tone={styles.violet} />
      </Grow>

      <Module at={[LONG, 0]} size={[SHORT, LONG]} from={[1, 1]} tone={styles.accounts}>
        <Grow at={0.26}>
          <Coins at={[5.35, 0.95, THICK]} count={6} />
        </Grow>
        <Grow at={0.31}>
          <Coins at={[6.25, 1.5, THICK]} count={4} />
        </Grow>
        <Grow at={0.36}>
          <Coins at={[5.35, 2, THICK]} count={2} />
        </Grow>
        <Box at={[4.9, 2.75, THICK]} size={[1.7, 1.2, 0.1]} tone={styles.white} />
        {[3, 3.3, 3.6].map(y => (
          <polyline key={y} className={styles.entry} points={toPoints([[5.1, y, 0.44], [6.3, y, 0.44]])} />
        ))}
      </Module>

      <Module at={[0, SHORT]} size={[SHORT, LONG]} from={[-1, -1]} tone={styles.making}>
        <Box at={[0.75, 3, THICK]} size={[1.1, 3.6, 0.5]} tone={styles.belt} />
        {[3.3, 4.5].map(y => (
          <g key={y} data-build="move" data-x="16" data-y="-9" data-at="0.4" data-span="0.4">
            <Box at={[1, y, 0.84]} size={[0.6, 0.6, 0.55]} tone={styles.blue} />
          </g>
        ))}
        <Box at={[0.38, 4.75, THICK]} size={[0.24, 0.34, 1.6]} tone={styles.white} />
        <Box at={[1.98, 4.75, THICK]} size={[0.24, 0.34, 1.6]} tone={styles.white} />
        <Box at={[0.38, 4.75, THICK + 1.6]} size={[1.84, 0.34, 0.36]} tone={styles.violet} />
        <g data-build="move" data-x="16" data-y="-9" data-at="0.4" data-span="0.4">
          <Box at={[1, 5.7, 0.84]} size={[0.6, 0.6, 0.55]} tone={styles.violet} />
        </g>
      </Module>

      <Module at={[SHORT, LONG]} size={[LONG, SHORT]} from={[-1, 1]} tone={styles.stock}>
        {[
          [3.1, 5.65, THICK],
          [4.2, 4.75, THICK],
          [5.45, 4.75, THICK],
          [5.45, 4.75, THICK + CARTON],
          [4.45, 5.85, THICK],
          [5.75, 5.9, THICK],
        ].map(([x, y, z], i) => (
          <Grow key={`${x}-${y}-${z}`} at={0.28 + i * 0.04}>
            <Carton at={[x, y, z]} />
          </Grow>
        ))}
      </Module>

      {/* Runs around the front once everything is one platform */}
      <polyline
        className={styles.edge}
        points={toPoints([[0, SIZE, THICK], [SIZE, SIZE, THICK], [SIZE, 0, THICK]])}
        pathLength={1}
        data-build="draw"
        data-at="0.6"
        data-span="0.35"
      />

      <g data-build="pop" data-at="0.66" data-span="0.2">
        <path className={styles.pin} d={`M${middle.x - 11} ${middle.y - 22}L${middle.x} ${middle.y - 2}L${middle.x + 11} ${middle.y - 22}Z`} />
        <circle className={styles.pin} cx={middle.x} cy={middle.y - 46} r="31" />
        <Portrait id="modules-customer" who="lena" x={middle.x} y={middle.y - 46} r={26} />
      </g>

      {badges.map(({ icon: Icon, x, y, at }) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <g data-build="pop" data-at={at} data-span="0.16">
            <rect className={styles.badge} x="-22" y="-22" width="44" height="44" rx="13" />
            <Icon className={styles.icon} x={-11} y={-11} size={22} strokeWidth={1.9} />
          </g>
        </g>
      ))}
    </svg>
  )
}
