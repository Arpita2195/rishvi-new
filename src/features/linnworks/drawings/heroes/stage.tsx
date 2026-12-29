import { Package } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { Canvas, drawingStyles as flat } from '@/shared/components/ui/FlatDrawing'
import { Act, StoryDrawing } from '../../components/StoryDrawing'
import { Glyph, partStyles, Pill, Words } from '../parts'
import styles from './stage.module.css'

// What the drawings at the top of the Linnworks category pages share.

export { styles as stageStyles }

interface StageProps {
  /** Width and height of the drawing. */
  wide: [w: number, h: number]
  phone: [w: number, h: number]
  /** Draws the scene. When `narrow`, the same parts stand closer together, so everything is larger on a phone. */
  children: (narrow: boolean) => ReactNode
}

/** A story on a soft lavender and blue ground. Phones get the same picture, with less space between its parts and larger letters. */
export function Stage({ wide, phone, children }: StageProps) {
  const drawn = ([w, h]: [number, number], narrow: boolean) => (
    <Canvas w={w} h={h}>
      <path
        className={flat.backdrop}
        d={`M${w * 0.05} ${h * 0.5}C${w * 0.02} ${h * 0.2} ${w * 0.2} ${h * 0.05} ${w * 0.48} ${h * 0.05}C${w * 0.8} ${h * 0.04} ${w * 0.97} ${h * 0.24} ${w * 0.96} ${h * 0.56}C${w * 0.95} ${h * 0.86} ${w * 0.76} ${h * 0.97} ${w * 0.48} ${h * 0.97}C${w * 0.2} ${h * 0.97} ${w * 0.08} ${h * 0.84} ${w * 0.05} ${h * 0.5}Z`}
      />
      <ellipse className={flat.blueSoft} cx={w * 0.72} cy={h * 0.7} rx={w * 0.25} ry={h * 0.22} />
      {children(narrow)}
    </Canvas>
  )
  return <StoryDrawing wide={drawn(wide, false)} phone={drawn(phone, true)} />
}

export function At({ x, y, scale, children }: { x: number; y: number; scale?: number; children: ReactNode }) {
  return <g transform={`translate(${x} ${y})${scale ? ` scale(${scale})` : ''}`}>{children}</g>
}

/** A line between two parts, and a dot that travels along it when it is its turn. */
export function Way({ d, at }: { d: string; at?: number }) {
  return (
    <>
      <path className={styles.line} d={d} />
      {at !== undefined && (
        <g data-act="run" data-at={at} opacity={0}>
          <path className={styles.dot} d={d} pathLength={1} />
        </g>
      )}
    </>
  )
}

interface StationProps {
  x: number
  y: number
  w: number
  h: number
  label: string
  /** Size of the name, when it is long for its card. */
  size?: number
  /** When it is its turn in the story. */
  turn?: [at: number, until: number]
  children: ReactNode
}

/** A white card with a small picture and its name below it. It is lifted a little when it is its turn. */
export function Station({ x, y, w, h, label, size = 15, turn, children }: StationProps) {
  const card = (
    <>
      <rect className={styles.sheet} width={w} height={h} rx="16" />
      {children}
      <Words x={w / 2} y={h - 14} size={size} anchor="middle" head>
        {label}
      </Words>
    </>
  )
  return (
    <At x={x} y={y}>
      {turn ? (
        <Act does="lift" at={turn[0]} until={turn[1]}>
          {card}
        </Act>
      ) : (
        card
      )}
    </At>
  )
}

/** One order in a list: its number and what stands at the end of the row. */
export function OrderRow({ y, w, order, on, children }: { y: number; w: number; order: string; on?: boolean; children?: ReactNode }) {
  return (
    <At x={12} y={y}>
      <rect className={on ? partStyles.rowOn : partStyles.row} width={w} height="32" rx="9" />
      <Glyph icon={Package} x={18} y={16} size={18} tone={on ? 'icon' : 'iconBlue'} />
      <Words x={34} y={21.5} size={14.5}>
        {order}
      </Words>
      {children}
    </At>
  )
}

interface Step {
  name: string
  tone: 'white' | 'violet' | 'blue' | 'strong'
  at: number
}

/** The status of an order, which changes during the story; x is its right edge. The last one stays. */
export function Status({ x, y = 4, steps }: { x: number; y?: number; steps: Step[] }) {
  return steps.map(({ name, tone, at }, i) => {
    const pill = (
      <Pill x={x} y={y} size={13.5} tone={tone} end>
        {name}
      </Pill>
    )
    const next = steps[i + 1]
    return next ? (
      <Act key={name} does="during" at={at} until={next.at}>
        {pill}
      </Act>
    ) : (
      <Act key={name} does="show" at={at}>
        {pill}
      </Act>
    )
  })
}

/** Lines of code. A word in [brackets] is a keyword, one in {braces} a value. */
export function CodeLines({ x, y, lines, size = 14, gap = 23 }: { x: number; y: number; lines: string[]; size?: number; gap?: number }) {
  return lines.map((line, i) => (
    <text key={line} className={styles.codeText} x={x} y={y + i * gap} style={{ '--size': `${size}px` } as CSSProperties} xmlSpace="preserve">
      {line.split(/(\[[^\]]+\]|\{[^}]+\})/).map((part, k) => (
        <tspan key={k} className={part.startsWith('[') ? styles.codeWord : part.startsWith('{') ? styles.codeValue : styles.codePlain}>
          {part.replace(/^[[{]|[\]}]$/g, '')}
        </tspan>
      ))}
    </text>
  ))
}

/** The printer, 116 wide and 126 high, and the label that comes out of it. */
export function LabelPrinter({ at, name }: { at: number; name?: string }) {
  return (
    <>
      <Act does="move" at={at} y={59}>
        <rect className={flat.paper} x="24" y="0" width="68" height="66" rx="5" />
        <rect className={flat.violet} x="33" y="10" width="26" height="8" rx="4" />
        <rect className={flat.violetTint} x="33" y="24" width="42" height="6" rx="3" />
        {[0, 5, 9, 16, 20, 27, 32, 38, 43].map((bar, i) => (
          <rect key={bar} className={flat.navy} x={34 + bar} y="38" width={i % 3 ? 2.2 : 3.6} height="20" />
        ))}
      </Act>
      <rect className={flat.frame} y="60" width="116" height="66" rx="13" />
      <rect className={flat.violetDark} x="14" y="56" width="88" height="9" rx="4.5" />
      <circle className={flat.blue} cx="101" cy="80" r="4" />
      {name && (
        <Words x={58} y={108} size={15} tone="light" anchor="middle" head>
          {name}
        </Words>
      )}
    </>
  )
}

/** A van, 172 wide and 104 high. */
export function Van() {
  return (
    <>
      <path className={flat.violet} d="M0 12A12 12 0 0 1 12 0H112V86H0Z" />
      <path className={flat.blue} d="M112 24H142A12 12 0 0 1 152 30L170 56A10 10 0 0 1 172 62V86H112Z" />
      <path className={flat.glass} d="M122 34H140A6 6 0 0 1 145 37L157 56H122Z" />
      <rect className={flat.violetDark} y="80" width="172" height="8" rx="4" />
      <Glyph icon={Package} x={56} y={42} size={40} tone="iconLight" />
      {[36, 136].map(x => (
        <g key={x}>
          <circle className={flat.navy} cx={x} cy="88" r="16" />
          <circle className={flat.violetTint} cx={x} cy="88" r="6" />
        </g>
      ))}
    </>
  )
}
