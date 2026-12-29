import { Cloud, Cog, ShieldCheck, Sparkles, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { moveTo, type Point } from '@/shared/components/ui/Isometric'
import { drawingStyles as styles, Tile } from '@/shared/components/ui/FlatDrawing'
import { Block, Drop, Flat, Floor, Front, Side, toPath } from './iso'

// A small object on the same base for each of the five Power pages.

const Mini = ({ children }: { children: ReactNode }) => (
  <svg className={styles.drawing} viewBox="-146 -112 292 284" focusable="false">
    <Floor size={[5.2, 5.2]} />
    {children}
  </svg>
)

/** An icon that floats over a place. */
const Sign = ({ icon, over, at, blue, size = 58 }: { icon: LucideIcon; over: Point; at: number; blue?: boolean; size?: number }) => (
  <g transform={moveTo(over)}>
    <Tile icon={icon} x={0} y={0} at={at} size={size} blue={blue} />
  </g>
)

/** A chip with its contacts. */
export function MiniAiScene() {
  const pins = [1.35, 2.05, 2.75, 3.45]
  return (
    <Mini>
      {pins.map(p => (
        <g key={p}>
          <Flat at={[p, 0.4, 0.01]} w={0.28} d={4.4} className={styles.violetTint} />
          <Flat at={[0.4, p, 0.01]} w={4.4} d={0.28} className={styles.blueTint} />
        </g>
      ))}
      <Block at={[1, 1, 0]} size={[3.2, 3.2, 0.7]} tone="navy" />
      <Drop at={0.15} from={-26}>
        <Block at={[1.6, 1.6, 0.7]} size={[2, 2, 0.35]} tone="violet" />
        <Flat at={[1.95, 1.95, 1.05]} w={1.3} d={1.3} className={styles.violetTint} />
      </Drop>
      <Sign icon={Sparkles} over={[2.6, 2.6, 2.9]} at={0.45} />
    </Mini>
  )
}

/** Blocks that stack up. */
export function MiniBuildScene() {
  return (
    <Mini>
      <Block at={[0.7, 0.7, 0]} size={[1.8, 1.8, 1.6]} tone="violetTint" />
      <Block at={[2.7, 0.7, 0]} size={[1.8, 1.8, 1.6]} tone="blue" />
      <Block at={[0.7, 2.7, 0]} size={[1.8, 1.8, 1.6]} tone="violet" />
      <Drop at={0.1} from={-24}>
        <Block at={[2.7, 2.7, 0]} size={[1.8, 1.8, 1.6]} tone="white" />
        <Front at={[3, 4.5, 0.35]} w={1.2} h={0.9} className={styles.violetTint} />
        <Side at={[4.5, 3, 0.35]} d={1.2} h={0.9} className={styles.blueTint} />
      </Drop>
      <Drop at={0.4} from={-50}>
        <Block at={[0.7, 0.7, 1.6]} size={[1.8, 1.8, 1.6]} tone="blue" />
      </Drop>
      <Drop at={0.6} from={-50}>
        <Block at={[2.7, 0.7, 1.6]} size={[1.8, 1.8, 1.6]} tone="violet" />
      </Drop>
    </Mini>
  )
}

/** Everything lies in order under one shield. */
export function MiniGovernScene() {
  return (
    <Mini>
      {(['violetTint', 'white', 'blueTint', 'white'] as const).map((tone, i) => (
        <Drop key={i} at={i * 0.1} from={-24}>
          <Block at={[0.8, 0.8, i * 0.55]} size={[3.6, 3.6, 0.38]} tone={tone} />
          <Front at={[1.1, 4.4, i * 0.55 + 0.1]} w={0.5} h={0.18} className={i % 2 ? styles.violet : styles.white} />
        </Drop>
      ))}
      <Sign icon={ShieldCheck} over={[2.6, 2.6, 3.3]} at={0.5} size={76} />
    </Mini>
  )
}

/** The boxes go over from the old rack to the new one. */
export function MiniMigrateScene() {
  const rack = (x: number, y: number, h: number, tone: 'violetTint' | 'navy') => (
    <>
      <Block at={[x, y, 0]} size={[1.6, 1.9, h]} tone={tone} />
      {Array.from({ length: Math.floor(h / 0.7) }, (_, i) => (
        <g key={i}>
          <Front at={[x + 0.2, y + 1.9, 0.25 + i * 0.7]} w={1.2} h={0.36} className={tone === 'navy' ? styles.violet : styles.white} />
          <Side at={[x + 1.6, y + 0.25, 0.25 + i * 0.7]} d={1.4} h={0.36} className={tone === 'navy' ? styles.blue : styles.violetSoft} />
        </g>
      ))}
    </>
  )
  return (
    <Mini>
      {rack(3.1, 0.5, 3.4, 'navy')}
      <path className={styles.track} d={toPath([[1.4, 3.2, 1.9], [1.4, 1.4, 3.4], [3, 1.4, 3.6]])} />
      {rack(0.6, 2.8, 1.6, 'violetTint')}
      <Drop at={0.3} from={-30}>
        <Block at={[2.9, 3.2, 0]} size={[1.1, 1.1, 1]} tone="blue" />
      </Drop>
      <Sign icon={Cloud} over={[1, 0.8, 2.5]} at={0.5} size={48} blue />
    </Mini>
  )
}

/** The switches are set, and it runs. */
export function MiniSetupScene() {
  return (
    <Mini>
      <Block at={[0.7, 0.7, 0]} size={[3.8, 3.8, 0.7]} tone="white" />
      {[1.1, 2.3, 3.5].map((y, i) => (
        <g key={y}>
          <Flat at={[1.05, y, 0.7]} w={3.1} d={0.5} className={i === 1 ? styles.blueTint : styles.violetTint} />
          <g data-build="move" data-x={-32} data-y={-18} data-at={0.1 + i * 0.16} data-span="0.3">
            <Block at={[[3.2, 2.3, 3.4][i] ?? 0, y - 0.1, 0.7]} size={[0.7, 0.7, 0.7]} tone={i === 1 ? 'blue' : 'violet'} />
          </g>
        </g>
      ))}
      <Sign icon={Cog} over={[1.6, 1.6, 2.9]} at={0.5} size={62} />
    </Mini>
  )
}
