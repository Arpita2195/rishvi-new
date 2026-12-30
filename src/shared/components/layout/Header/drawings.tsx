import type { CSSProperties, ReactNode } from 'react'
import { Box, Face, Figure, toPixels, toPoints, type Point } from '@/shared/components/ui/Isometric'
import type { NavLink } from '@/shared/config/navigation'
import { routes } from '@/shared/config/routes'
import styles from './drawings.module.css'

/** A part of a drawing set down in this order; order 0 is what they stand on, and is always there. */
function Part({ order, children }: { order: number; children: ReactNode }) {
  return (
    <g className={order ? styles.part : undefined} style={{ '--order': order } as CSSProperties}>
      {children}
    </g>
  )
}

/** A rectangle on the front of something that stands upright at this depth. */
function Panel({ x, y, z, w, h, tone }: { x: number; y: number; z: number; w: number; h: number; tone?: string }) {
  return (
    <Face
      className={tone}
      points={[[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]]}
    />
  )
}

const Wire = ({ points }: { points: Point[] }) => <polyline className={styles.wire} points={toPoints(points)} />

/** A parcel with a band of tape over it. */
function Parcel({ x, y, z = 0, size = 0.55 }: { x: number; y: number; z?: number; size?: number }) {
  return (
    <>
      <Box at={[x, y, z]} size={[size, size, size * 0.8]} tone={styles.tint} />
      <Box at={[x + size * 0.38, y, z + size * 0.8]} size={[size * 0.24, size, 0.03]} tone={styles.violet} />
    </>
  )
}

/** Parcels on a belt under a machine that handles each one. */
const macros = (
  <>
    <Part order={0}>
      <Box at={[1.35, 0.85, 0]} size={[0.3, 0.3, 1.55]} tone={styles.violet} />
      <Box at={[0.15, 1.3, 0]} size={[2.9, 0.8, 0.22]} tone={styles.navy} />
    </Part>
    <Part order={1}>
      <Parcel x={0.3} y={1.42} z={0.22} />
      <Parcel x={1.25} y={1.42} z={0.22} />
      <Parcel x={2.3} y={1.42} z={0.22} />
    </Part>
    {/* Stands with the belt, but is drawn after the parcels that pass under it */}
    <Part order={0}>
      <Box at={[1.35, 0.85, 1.55]} size={[0.3, 1.15, 0.22]} tone={styles.violet} />
      <g className={styles.scan}>
        <Box at={[1.4, 1.65, 1.15]} size={[0.2, 0.2, 0.4]} tone={styles.blue} />
      </g>
    </Part>
  </>
)

/** A report on a screen, fed by the database behind it. */
const scripts = (
  <>
    <Part order={0}>
      {[0, 0.42, 0.84].map(z => (
        <Box key={z} at={[0.25, 0.3, z]} size={[0.8, 0.8, 0.32]} tone={styles.blue} />
      ))}
    </Part>
    <Part order={1}>
      <Wire points={[[0.65, 1.1, 0.5], [0.65, 1.75, 0.5], [1.05, 1.75, 0.5]]} />
      <Box at={[1.05, 1.65, 0]} size={[1.9, 0.14, 1.55]} tone={styles.navy} />
      <Panel x={1.13} y={1.8} z={0.1} w={1.74} h={1.34} tone={styles.paper} />
    </Part>
    <Part order={2}>
      {[0.4, 0.75, 0.55, 1].map((h, i) => (
        <Panel key={i} x={1.3 + i * 0.38} y={1.81} z={0.25} w={0.24} h={h} tone={i % 2 ? styles.ink : styles.sky} />
      ))}
    </Part>
  </>
)

/** A wheel on the side of the van: a circle laid into the plane of that side. */
function Wheel({ x, y, z }: { x: number; y: number; z: number }) {
  const side = (depth: number) => {
    const at = toPixels([x, depth, z])
    return `matrix(0.866 0.5 0 1 ${at.x.toFixed(1)} ${at.y.toFixed(1)})`
  }

  return (
    <>
      <circle className={styles.tyre} r="7" transform={side(y - 0.1)} />
      <g transform={side(y)}>
        <circle className={styles.tyre} r="7" />
        <circle className={styles.paper} r="2.8" />
      </g>
    </>
  )
}

/** A van with its back door open, and one parcel going in. */
const shipping = (
  <>
    <Part order={0}>
      <Box at={[0.25, 0.7, 0.28]} size={[0.7, 1, 0.75]} tone={styles.violet} />
      <Panel x={0.36} y={1.71} z={0.66} w={0.46} h={0.28} tone={styles.paper} />
      <Box at={[0.98, 0.7, 0.28]} size={[1.22, 1, 1.15]} tone={styles.tint} />
      <Panel x={1.1} y={1.71} z={0.78} w={0.98} h={0.2} tone={styles.ink} />
      {/* The open back, and its door swung out on the far side */}
      <Face className={styles.hold} points={[[2.2, 0.8, 0.36], [2.2, 1.6, 0.36], [2.2, 1.6, 1.32], [2.2, 0.8, 1.32]]} />
      <Box at={[2.2, 0.64, 0.36]} size={[0.55, 0.06, 0.96]} tone={styles.violet} />
      <Wheel x={0.6} y={1.72} z={0.26} />
      <Wheel x={1.75} y={1.72} z={0.26} />
    </Part>
    <Part order={1}>
      <Parcel x={1.6} y={2.35} />
      <Parcel x={2.35} y={2.25} />
    </Part>
    {/* Drawn where it ends up, so that without movement it is already in the van */}
    <g className={styles.load}>
      <Parcel x={2} y={1} z={0.36} size={0.45} />
    </g>
  </>
)

/** One press of a button on the orders screen. */
const onScreen = (
  <>
    <Part order={0}>
      <Box at={[1, 1.35, 0]} size={[0.5, 0.35, 0.25]} tone={styles.tint} />
      <Box at={[0.25, 1.4, 0.25]} size={[2.2, 0.14, 1.6]} tone={styles.navy} />
      <Panel x={0.33} y={1.55} z={0.33} w={2.04} h={1.44} tone={styles.paper} />
    </Part>
    <Part order={1}>
      {[1.4, 1.08, 0.76].map(z => (
        <Panel key={z} x={0.5} y={1.56} z={z} w={1.7} h={0.18} tone={styles.light} />
      ))}
    </Part>
    <Part order={2}>
      <Panel x={1.4} y={1.57} z={0.44} w={0.8} h={0.22} tone={styles.ink} />
    </Part>
  </>
)

/** Three shops joined to one stock. */
const channels = (
  <>
    <Part order={0}>
      <Wire points={[[0.65, 0.65], [1.6, 0.65], [1.6, 1.6]]} />
      <Wire points={[[0.65, 2.55], [0.65, 1.6], [1.6, 1.6]]} />
      <Wire points={[[2.55, 0.65], [2.55, 1.6], [1.6, 1.6]]} />
    </Part>
    {(
      [
        [0.25, 0.25, styles.violet],
        [2.15, 0.25, styles.blue],
        [0.25, 2.15, styles.tint],
      ] as const
    ).map(([x, y, tone], i) => (
      <Part key={tone} order={i + 1}>
        <Box at={[x, y, 0]} size={[0.75, 0.75, 0.6]} tone={styles.white} />
        <Box at={[x - 0.07, y - 0.07, 0.6]} size={[0.89, 0.89, 0.18]} tone={tone} />
        <Panel x={x + 0.25} y={y + 0.76} z={0} w={0.25} h={0.38} tone={styles.ink} />
      </Part>
    ))}
    <Part order={4}>
      <Parcel x={1.25} y={1.25} size={0.7} />
      <Parcel x={2.35} y={2.35} />
    </Part>
  </>
)

/** A phone app beside the blocks it is built from. */
const apps = (
  <>
    <Part order={0}>
      <Box at={[0.35, 0.45, 0]} size={[0.65, 0.65, 0.65]} tone={styles.blue} />
      <Box at={[0.35, 0.45, 0.65]} size={[0.65, 0.65, 0.65]} tone={styles.tint} />
    </Part>
    <Part order={1}>
      <Box at={[1.35, 1.35, 0]} size={[1.05, 0.16, 1.9]} tone={styles.navy} />
      <Panel x={1.43} y={1.52} z={0.14} w={0.89} h={1.62} tone={styles.paper} />
    </Part>
    <Part order={2}>
      <Panel x={1.53} y={1.53} z={1.3} w={0.69} h={0.3} tone={styles.ink} />
      <Panel x={1.53} y={1.53} z={0.8} w={0.3} h={0.36} tone={styles.light} />
      <Panel x={1.92} y={1.53} z={0.8} w={0.3} h={0.36} tone={styles.sky} />
      <Panel x={1.53} y={1.53} z={0.35} w={0.69} h={0.22} tone={styles.light} />
    </Part>
  </>
)

const scenes: Partial<Record<NavLink['href'], ReactNode>> = {
  [routes.macros]: macros,
  [routes.customScripts]: scripts,
  [routes.shippingIntegrations]: shipping,
  [routes.onScreenAutomation]: onScreen,
  [routes.channelIntegrations]: channels,
}

/** Where the one who walks through the drawings stands in each of them. */
const spots: Partial<Record<NavLink['href'], Point>> = {
  [routes.macros]: [0.5, 2.85],
  [routes.customScripts]: [0.75, 2.6],
  [routes.shippingIntegrations]: [0.8, 2.65],
  [routes.onScreenAutomation]: [3, 1.15],
  [routes.channelIntegrations]: [2.25, 3.05],
}

const appsSpot: Point = [0.9, 2.55]

/**
 * The drawing of an entry of the mega menu; the one without a page of its own gets the app. The
 * scene changes with the entry, while the same person walks over to their place in the new one.
 */
export function MenuDrawing({ href }: { href?: NavLink['href'] }) {
  const { x, y } = toPixels((href && spots[href]) || appsSpot)

  return (
    <svg className={styles.drawing} viewBox="-92 -46 184 154" aria-hidden="true" focusable="false">
      <Box at={[0, 0, -0.2]} size={[3.3, 3.3, 0.2]} tone={styles.floor} />
      <g key={href ?? 'apps'}>{href ? scenes[href] : apps}</g>
      <g className={styles.walker} style={{ transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)` }}>
        {/* A new element for each entry, so that the steps start again */}
        <g key={href ?? 'apps'} className={styles.steps}>
          <Figure look="brown" coat="var(--violet)" />
        </g>
      </g>
    </svg>
  )
}
