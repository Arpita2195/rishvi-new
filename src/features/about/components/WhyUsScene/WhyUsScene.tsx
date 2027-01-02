import type { ReactNode } from 'react'
import { Box, Face, moveTo, toPixels, toPoints, type Point } from '@/shared/components/ui/Isometric'
import { Disc, Panel, Person } from './isometric'
import styles from './WhyUsScene.module.css'

/** Platforms are square and sit in a zigzag, joined by straight tracks. */
const PLATFORM = 6.6
const STEP = 10

const places = {
  change: [0, 0],
  marketing: [STEP, 0],
  training: [STEP, STEP],
} as const satisfies Record<string, Point>

function Platform({ at, tone, children }: { at: Point; tone: string | undefined; children: ReactNode }) {
  const inset = 0.22
  const far = PLATFORM - inset
  return (
    <g transform={moveTo(at)}>
      <g data-motion="platform">
        <Box at={[0, 0, -0.45]} size={[PLATFORM, PLATFORM, 0.45]} tone={tone} />
        <Face className={styles.floor} points={[[inset, inset], [far, inset], [far, far], [inset, far]]} />
        {children}
      </g>
    </g>
  )
}

function Piece({ children }: { children: ReactNode }) {
  return <g data-motion="piece">{children}</g>
}

/** Change management: a guide walks the team through a clear new workflow. */
function ChangeManagement() {
  const y = 1.36
  const steps = [2.95, 2.1, 1.25]
  return (
    <Platform at={places.change} tone={styles.lavender}>
      <Piece>
        <Panel at={[0.7, 1.2, 0.55]} width={5} height={3} />
        {steps.map((z, i) => (
          <g key={z}>
            <polyline
              className={styles.wire}
              pathLength={1}
              data-motion="line"
              points={toPoints([[1.75, y, 2.1], [2.5, y, 2.1], [2.5, y, z], [3.2, y, z]])}
            />
            <Face
              className={i === 0 ? styles.accent : styles.soft}
              points={[[3.2, y, z - 0.27], [5.15, y, z - 0.27], [5.15, y, z + 0.27], [3.2, y, z + 0.27]]}
            />
            <Disc at={[3.52, y, z]} radius={0.13} className={i === 0 ? styles.paper : styles.violetFill} />
          </g>
        ))}
        <Disc at={[1.6, y, 2.1]} radius={0.42} className={styles.blueFill} />
        <polyline
          className={styles.tick}
          points={toPoints([[1.42, y, 2.1], [1.55, y, 1.95], [1.8, y, 2.26]])}
        />
      </Piece>
      <Piece>
        <Person at={[0.8, 3.4]} look="dark" coat="violet" />
      </Piece>
      <Piece>
        <Person at={[3, 4.9]} look="brown" coat="blue" />
        <Person at={[4.2, 4.5]} look="black" coat="blue" />
        <Person at={[5.2, 3.7]} look="dark" coat="blue" />
      </Piece>
    </Platform>
  )
}

const bars = [
  { x: 0.7, height: 0.8, tone: styles.pale },
  { x: 2, height: 1.7, tone: styles.lavender },
  { x: 3.3, height: 2.9, tone: styles.blue },
  { x: 4.6, height: 4.3, tone: styles.violet },
]
const BAR = { y: 1.5, size: 1.05 }

/** Strategic marketing: results that grow, with the trend drawn above them. */
function StrategicMarketing() {
  const front = BAR.y + BAR.size
  const trend = bars.map(({ x, height }) => [x + BAR.size / 2, BAR.y + BAR.size / 2, height + 0.75] as const)
  return (
    <Platform at={places.marketing} tone={styles.sky}>
      {bars.map(({ x, height, tone }, i) => (
        <g key={x}>
          {/* The bar rises out of the floor, so everything below its base stays hidden */}
          <clipPath id={`why-us-bar-${i}`}>
            <Face
              points={[
                [x, front, 0],
                [x + BAR.size, front, 0],
                [x + BAR.size, BAR.y, 0],
                [x + BAR.size, BAR.y, 6],
                [x, front, 6],
              ]}
            />
          </clipPath>
          <g clipPath={`url(#why-us-bar-${i})`}>
            <g data-motion="bar" data-rise={-toPixels([0, 0, height]).y}>
              <Box at={[x, BAR.y, 0]} size={[BAR.size, BAR.size, height]} tone={tone} />
            </g>
          </g>
        </g>
      ))}
      <polyline className={styles.trend} pathLength={1} data-motion="line" points={toPoints(trend)} />
      {trend.map((point) => (
        <circle key={point[0]} r="5" className={styles.trendDot} transform={moveTo(point)} data-motion="dot" />
      ))}
      <Piece>
        <Person at={[1.7, 4.6]} look="brown" coat="violet" />
        <Person at={[3.2, 5.1]} look="black" coat="blue" />
      </Piece>
    </Platform>
  )
}

/** Training: a lesson on screen, a trainer and a full class. */
function Training() {
  const y = 1.06
  return (
    <Platform at={places.training} tone={styles.lavender}>
      <Piece>
        <Panel at={[1.1, 0.9, 0.7]} width={4.6} height={2.9} />
        <Face
          className={styles.lesson}
          points={[[1.45, y, 1.5], [5.35, y, 1.5], [5.35, y, 3.25], [1.45, y, 3.25]]}
        />
        <Disc at={[3.4, y, 2.38]} radius={0.58} className={styles.paper} />
        <Face className={styles.violetFill} points={[[3.22, y, 2.08], [3.22, y, 2.68], [3.74, y, 2.38]]} />
        <polyline className={styles.progressBed} points={toPoints([[1.5, y, 1.16], [5.3, y, 1.16]])} />
        <polyline
          className={styles.progress}
          pathLength={1}
          data-motion="line"
          points={toPoints([[1.5, y, 1.16], [4, y, 1.16]])}
        />
      </Piece>
      <Piece>
        <Person at={[0.9, 2.5]} look="dark" coat="violet" />
      </Piece>
      <Piece>
        <Person at={[2.6, 3.7]} look="brown" coat="blue" />
        <Person at={[4, 3.7]} look="black" coat="blue" />
        <Person at={[5.4, 3.7]} look="dark" coat="blue" />
      </Piece>
      <Piece>
        <Person at={[1.9, 5.3]} look="brown" coat="blue" />
        <Person at={[3.3, 5.3]} look="black" coat="blue" />
        <Person at={[4.7, 5.3]} look="dark" coat="blue" />
      </Piece>
    </Platform>
  )
}

/** The track between two platforms, with the parcel that travels along it. */
function Track({ from, to }: { from: Point; to: Point }) {
  const start = toPixels(from)
  const end = toPixels(to)
  const line = toPoints([from, to])
  const size = 0.62
  const middle = [(from[0] + to[0]) / 2 - size / 2, (from[1] + to[1]) / 2 - size / 2] as const
  return (
    <>
      <polyline points={line} className={styles.trackBed} data-motion="trackBed" />
      <polyline points={line} pathLength={1} className={styles.track} data-motion="track" />
      <g data-motion="parcel" data-x={(end.x - start.x) / 2} data-y={(end.y - start.y) / 2}>
        <Box at={[...middle, 0]} size={[size, size, 0.48]} tone={styles.sky} />
      </g>
    </>
  )
}

/** A decorative drawing of the three services in the list, one platform for each. */
export function WhyUsScene() {
  const middle = PLATFORM / 2
  return (
    <svg viewBox="-190 -105 640 640" className={styles.scene} data-motion="scene" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="why-us-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b9a5ee" stopOpacity="0.28" />
          <stop offset="65%" stopColor="#b9a5ee" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#b9a5ee" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="130" cy="270" rx="310" ry="250" fill="url(#why-us-glow)" />
      <ChangeManagement />
      <Track from={[PLATFORM, middle]} to={[STEP, middle]} />
      <StrategicMarketing />
      <Track from={[STEP + middle, PLATFORM]} to={[STEP + middle, STEP]} />
      <Training />
    </svg>
  )
}
