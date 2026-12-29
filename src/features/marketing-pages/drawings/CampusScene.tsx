import { Code2, Headset, Megaphone, Store, Zap, type LucideIcon } from 'lucide-react'
import { moveTo } from '@/shared/components/ui/Isometric'
import { drawingStyles as styles, Tile } from '@/shared/components/ui/FlatDrawing'
import { Awning, Block, Drop, Flat, Floor, Front, Side, type Tone } from './iso'

interface BuildingProps {
  at: readonly [x: number, y: number]
  size: readonly [width: number, depth: number, height: number]
  roof: Tone
  windows: readonly [front: number, side: number]
  sign: LucideIcon
  blue?: boolean
  /** When it comes, from 0 to 1. */
  come: number
}

const STOREY = 1

/** A building with rows of windows and a sign on its roof. */
function Building({ at: [x, y], size: [w, d, h], roof, windows: [front, side], sign, blue, come }: BuildingProps) {
  const rows = Array.from({ length: Math.floor(h / STOREY) }, (_, i) => 0.35 + i * STOREY)
  const places = (count: number, length: number) => Array.from({ length: count }, (_, i) => 0.3 + (i * (length - 0.3)) / count)
  return (
    <Drop at={come} from={-46}>
      <Block at={[x, y, 0]} size={[w, d, h]} tone="white" />
      {rows.map((z, row) => (
        <g key={z}>
          {places(front, w).map((step, i) => (
            <Front key={i} at={[x + step, y + d, z]} w={(w - 0.3) / front - 0.3} h={0.6} className={(row + i) % 3 ? styles.glass : styles.violetTint} />
          ))}
          {places(side, d).map((step, i) => (
            <Side key={i} at={[x + w, y + step, z]} d={(d - 0.3) / side - 0.3} h={0.6} className={(row + i) % 3 ? styles.glass : styles.blueTint} />
          ))}
        </g>
      ))}
      <Block at={[x - 0.12, y - 0.12, h]} size={[w + 0.24, d + 0.24, 0.28]} tone={roof} />
      <g transform={moveTo([x + w / 2, y + d / 2, h + 0.28])}>
        <path className={styles.pole} d="M0 0V-24" />
        <Tile icon={sign} x={0} y={-42} at={come + 0.12} size={48} blue={blue} />
      </g>
    </Drop>
  )
}

/** A small tree. */
function Tree({ at: [x, y] }: { at: readonly [number, number] }) {
  return (
    <>
      <Block at={[x + 0.18, y + 0.18, 0]} size={[0.2, 0.2, 0.35]} tone="navy" />
      <Block at={[x, y, 0.35]} size={[0.56, 0.56, 0.75]} tone="blueTint" />
    </>
  )
}

/** The services as a campus: a building each, and all on the same paths. In the middle is what connects them. */
export function CampusScene() {
  return (
    <svg className={styles.drawing} viewBox="-332 -128 664 536" focusable="false">
      <Floor size={[12.4, 12.4]} />
      {/* The paths */}
      <Flat at={[5.7, 0.5, 0]} w={1} d={11.4} className={styles.white} />
      <Flat at={[0.5, 5.7, 0]} w={11.4} d={1} className={styles.white} />

      <Building at={[1, 1]} size={[3.6, 3.4, 4.1]} roof="violet" windows={[3, 3]} sign={Code2} come={0} />
      <Tree at={[4.7, 0.9]} />
      <Building at={[7.9, 1.2]} size={[3.4, 3.2, 2.1]} roof="blue" windows={[3, 3]} sign={Megaphone} blue come={0.14} />
      <Tree at={[7.1, 3.9]} />
      <Building at={[1.2, 8]} size={[3.4, 3, 2]} roof="blue" windows={[2, 3]} sign={Store} blue come={0.26} />
      <Drop at={0.3} from={-20}>
        <Awning at={[1.1, 11, 1.15]} w={3.6} d={0.7} h={0.5} blue />
      </Drop>
      <Tree at={[4.7, 7.2]} />
      <Drop at={0.4} from={-46}>
        <Block at={[4.75, 4.75, 0]} size={[2.9, 2.9, 0.4]} tone="violetTint" />
        <Block at={[5.05, 5.05, 0.4]} size={[2.3, 2.3, 1.5]} tone="navy" />
        <Front at={[5.35, 7.35, 0.75]} w={1.7} h={0.8} className={styles.violet} />
        <Side at={[7.35, 5.35, 0.75]} d={1.7} h={0.8} className={styles.blue} />
        <g transform={moveTo([6.2, 6.2, 1.9])}>
          <path className={styles.pole} d="M0 0V-24" />
          <Tile icon={Zap} x={0} y={-46} at={0.52} size={56} />
        </g>
      </Drop>
      <Building at={[8, 8]} size={[3.2, 3.2, 1.3]} roof="violet" windows={[3, 3]} sign={Headset} come={0.6} />
      <Tree at={[7.1, 11]} />
      <Tree at={[11.4, 7]} />
    </svg>
  )
}
