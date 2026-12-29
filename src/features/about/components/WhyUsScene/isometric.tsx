import { Box, Face, Figure, moveTo, type FigureLook, type Point } from '@/shared/components/ui/Isometric'
import styles from './WhyUsScene.module.css'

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

/** Somebody standing at a position. */
export function Person({ at, look, coat }: { at: Point; look: FigureLook; coat: 'violet' | 'blue' }) {
  return (
    <g transform={moveTo(at)}>
      <Figure look={look} coat={`var(--${coat})`} />
    </g>
  )
}
