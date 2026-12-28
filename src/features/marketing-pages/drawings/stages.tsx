import type { ReactNode } from 'react'
import { moveTo } from '@/shared/components/ui/Isometric'
import { Awning, Block, Drop, Flat, Front, Side, toPath } from './iso'
import { drawingStyles as styles } from '@/shared/components/ui/FlatDrawing'

const SIDE = 4.2

/** A plot on a base that is one step higher at every stage. */
function Plot({ stage, children }: { stage: number; children: ReactNode }) {
  const height = stage * 0.42
  return (
    <svg className={styles.drawing} viewBox="-116 -150 232 298" focusable="false">
      <g transform="translate(0 12)">
        <Flat at={[0, 0, 0]} w={SIDE} d={SIDE} className={styles.shadow} />
      </g>
      <Block at={[0, 0, 0]} size={[SIDE, SIDE, height]} tone={stage % 2 ? 'violetTint' : 'blueTint'} />
      <g transform={`translate(0 ${-height * 30})`}>
        <Block at={[0, 0, 0]} size={[SIDE, SIDE, 0.12]} tone="floor" />
        <g transform="translate(0 -3.6)">{children}</g>
      </g>
    </svg>
  )
}

/** Somebody from far away: a coat and a head. */
function Visitor({ x, y, coat, face, hair, at }: { x: number; y: number; coat: string; face: string; hair: string; at: number }) {
  return (
    <g transform={moveTo([x, y])}>
      <g data-build="move" data-x="-26" data-y="-15" data-at={at} data-span="0.3">
        <ellipse className={styles.ground} rx="13" ry="6" />
        <path d="M-6 0V-13H6V0H1.500V-10H-1.500V0Z" fill="#20223d" />
        <path d="M-9 -12V-27C-9 -35 9 -35 9 -27V-12Z" fill={coat} />
        <circle cy="-39" r="7.500" fill={face} />
        <path d="M-7.800 -38C-9 -50 9 -50 7.800 -38C4 -43 -3 -43 -7.800 -38Z" fill={hair} />
      </g>
    </g>
  )
}

/** Notes of the wishes and a magnifier over the empty plot. */
export function DiscoveryStage() {
  return (
    <Plot stage={1}>
      <path className={styles.plotLine} d={`${toPath([[0.7, 0.7], [3.5, 0.7], [3.5, 3.5], [0.7, 3.5]])}Z`} />
      <Drop at={0.06}>
        <Block at={[0.7, 0.9, 0.3]} size={[2, 0.12, 2.7]} tone="white" />
        <Front at={[0.95, 1.03, 2.5]} w={1.1} h={0.2} className={styles.navy} />
        {[2.05, 1.65, 1.25, 0.85].map((z, i) => (
          <Front key={z} at={[0.95, 1.03, z]} w={[1.5, 1.2, 1.4, 0.9][i] ?? 1.2} h={0.16} className={i % 2 ? styles.blueTint : styles.violetTint} />
        ))}
      </Drop>
      <g data-build="move" data-x="46" data-y="-24" data-at="0.36" data-span="0.4">
        <path className={styles.handle} d="M41 44L62 72" />
        <circle className={styles.lens} cx="28" cy="26" r="23" />
      </g>
    </Plot>
  )
}

/** The plan of the shop lies on the plot. */
export function PlanningStage() {
  return (
    <Plot stage={2}>
      <Drop at={0.06}>
        <Block at={[0.4, 0.4, 0]} size={[3.4, 3.4, 0.1]} tone="blue" />
        <path className={styles.planLine} d={`${toPath([[0.8, 0.8, 0.1], [3.4, 0.8, 0.1], [3.4, 3.4, 0.1], [0.8, 3.4, 0.1]])}Z${toPath([[0.8, 2.1, 0.1], [2.1, 2.1, 0.1]])}${toPath([[2.1, 0.8, 0.1], [2.1, 1.6, 0.1]])}${toPath([[2.1, 2.1, 0.1], [2.1, 2.7, 0.1]])}`} />
      </Drop>
      {([[0.8, 0.8], [3.4, 0.8], [0.8, 3.4], [3.4, 3.4]] as const).map(([x, y], i) => (
        <Drop key={i} at={0.34 + i * 0.1} from={-26}>
          <Block at={[x - 0.13, y - 0.13, 0.1]} size={[0.26, 0.26, 0.9]} tone="violet" />
          <Block at={[x - 0.17, y - 0.17, 1]} size={[0.34, 0.34, 0.22]} tone="white" />
        </Drop>
      ))}
    </Plot>
  )
}

function Shell({ tone }: { tone: 'white' | 'floor' }) {
  return (
    <>
      <Block at={[0.7, 0.6, 0]} size={[2.8, 2.2, 2.2]} tone={tone} />
      <Block at={[0.6, 0.5, 2.1]} size={[3, 2.4, 0.14]} tone="violetTint" />
    </>
  )
}

/** The mockup: the shop as a white model with its lines. */
export function MockupStage() {
  return (
    <Plot stage={3}>
      <g data-build="grow" data-at="0.06" data-span="0.4">
        <Shell tone="floor" />
        <Block at={[0.5, 2.8, 1.9]} size={[3.2, 0.8, 0.16]} tone="violetTint" />
        <Block at={[1.1, 2.4, 2.24]} size={[2, 0.2, 0.6]} tone="floor" />
      </g>
      <g data-build="pop" data-at="0.44" data-span="0.2">
        {[
          [[1, 2.81, 0.5], [2, 2.81, 0.5], [2, 2.81, 1.5], [1, 2.81, 1.5]],
          [[2.4, 2.81, 0], [3.1, 2.81, 0], [3.1, 2.81, 1.5], [2.4, 2.81, 1.5]],
          [[3.51, 1, 0.6], [3.51, 2.2, 0.6], [3.51, 2.2, 1.5], [3.51, 1, 1.5]],
        ].map((shape, i) => (
          <path key={i} className={styles.paperLine} d={`${toPath(shape as never)}Z`} />
        ))}
      </g>
      <g data-build="move" data-x="-60" data-y="-20" data-at="0.5" data-span="0.36">
        <path className={styles.pencil} d="M44 34L72 -14" />
        <path className={styles.navy} d="M40 41L42 31L49 35Z" />
      </g>
    </Plot>
  )
}

/** Half of the shop has its colours, and the next part hangs on the crane. */
export function BuildingStage() {
  return (
    <Plot stage={4}>
      <Block at={[0.2, 0.2, 0]} size={[0.24, 0.24, 4]} tone="navy" />
      <Block at={[0.2, 0.2, 4]} size={[3, 0.24, 0.24]} tone="navy" />
      <Shell tone="white" />
      <Front at={[1, 2.81, 0.5]} w={1} h={1} className={styles.glass} />
      <Front at={[2.4, 2.81, 0]} w={0.7} h={1.5} className={styles.navy} />
      <Side at={[3.51, 1, 0.6]} d={1.2} h={0.9} className={styles.glass} />
      <g data-build="grow" data-at="0.1" data-span="0.3">
        {[0.6, 1.8, 3].map(x => (
          <path key={x} className={styles.pole} d={toPath([[x + 0.2, 3.3, 0], [x + 0.2, 3.3, 2.5]])} />
        ))}
        <Block at={[0.6, 3.05, 1.1]} size={[2.8, 0.4, 0.1]} tone="violetTint" />
      </g>
      <g data-build="move" data-y="-26" data-at="0.36" data-span="0.44">
        <path className={styles.pole} d={toPath([[2.6, 0.3, 4], [2.6, 0.3, 3.3]])} />
        <Block at={[1.6, 0.4, 2.6]} size={[2, 0.3, 0.7]} tone="violet" />
        <Front at={[1.95, 0.71, 2.85]} w={1.3} h={0.18} className={styles.white} />
      </g>
    </Plot>
  )
}

/** The shop is open and the customers come. */
export function OpenStage() {
  return (
    <Plot stage={5}>
      <Shell tone="white" />
      <Front at={[1, 2.81, 0.4]} w={1} h={1} className={styles.glass} />
      <Front at={[2.4, 2.81, 0]} w={0.7} h={1.4} className={styles.navy} />
      <Side at={[3.51, 1, 0.6]} d={1.2} h={0.9} className={styles.glass} />
      <Drop at={0.08} from={-24}>
        <Awning at={[0.5, 2.8, 1.6]} w={3.2} d={0.8} h={0.6} />
      </Drop>
      <Drop at={0.22} from={-24}>
        <Block at={[1.1, 2.3, 2.2]} size={[2, 0.2, 0.7]} tone="blue" />
        <Front at={[1.45, 2.51, 2.45]} w={1.3} h={0.18} className={styles.white} />
      </Drop>
      <Visitor x={1.1} y={3.85} coat="#6b3fd6" face="#e3ab84" hair="#33262b" at={0.36} />
      <Visitor x={2.5} y={3.8} coat="#2f6fc4" face="#8f5b3e" hair="#3a2a2e" at={0.48} />
      <Visitor x={3.85} y={3} coat="#408ee3" face="#f0bf9c" hair="#7a4a2c" at={0.6} />
    </Plot>
  )
}
