import type { LucideIcon } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { Canvas, drawingStyles as flat, Somebody } from '@/shared/components/ui/FlatDrawing'
import type { people } from '@/shared/components/ui/People'
import { cx } from '@/shared/lib/cx'
import { LiveDrawing } from '../components/LiveDrawing'
import styles from './parts.module.css'

// The parts of the large drawings on the Linnworks pages. They add words and movement to the shared flat drawings.

export { styles as partStyles }

type Name = keyof typeof people

/** The soft shape behind a drawing. */
const backdrop = (w: number, h: number) =>
  `M${w * 0.03} ${h * 0.52}C${w * 0.02} ${h * 0.2} ${w * 0.22} ${h * 0.03} ${w * 0.52} ${h * 0.03}C${w * 0.81} ${h * 0.03} ${w * 0.985} ${h * 0.22} ${w * 0.975} ${h * 0.54}C${w * 0.965} ${h * 0.82} ${w * 0.78} ${h * 0.97} ${w * 0.49} ${h * 0.97}C${w * 0.2} ${h * 0.97} ${w * 0.04} ${h * 0.82} ${w * 0.03} ${h * 0.52}Z`

/** A large drawing with its movement. Without another width it is 540 wide. */
export function Scene({ w = 540, h, bare, children }: { w?: number; h: number; bare?: boolean; children: ReactNode }) {
  return (
    <LiveDrawing>
      <Canvas w={w} h={h}>
        {!bare && <path className={flat.backdrop} d={backdrop(w, h)} />}
        {children}
      </Canvas>
    </LiveDrawing>
  )
}

interface WordsProps {
  x: number
  y: number
  size?: number
  tone?: 'soft' | 'light' | 'violet' | 'blue'
  /** In the font of the headings. */
  head?: boolean
  anchor?: 'start' | 'middle' | 'end'
  children: ReactNode
}

export function Words({ x, y, size = 16, tone, head, anchor, children }: WordsProps) {
  return (
    <text className={cx(styles.text, head && styles.head, tone && styles[tone])} x={x} y={y} style={{ '--size': `${size}px` } as CSSProperties} textAnchor={anchor}>
      {children}
    </text>
  )
}

/** A group that comes in out of its own middle. Its content is drawn around x and y. */
export function Pop({ x = 0, y = 0, at, span = 0.2, sway, children }: { x?: number; y?: number; at: number; span?: number; sway?: boolean; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={cx(sway && styles.sway)}>
        <g data-build="pop" data-at={at} data-span={span}>
          {children}
        </g>
      </g>
    </g>
  )
}

/** A line that draws itself; then a dot travels along it again and again. `wait` holds the dot back, in seconds. */
export function Flow({ d, at, span = 0.3, blue, wait = 0, still }: { d: string; at: number; span?: number; blue?: boolean; wait?: number; still?: boolean }) {
  return (
    <>
      <path className={flat.track} d={d} />
      <path className={blue ? flat.curveBlue : flat.curve} d={d} pathLength={1} data-build="draw" data-at={at} data-span={span} />
      {!still && <path className={cx(styles.dot, blue && styles.dotBlue)} d={d} pathLength={1} style={{ animationDelay: `${1.2 + wait}s` }} />}
    </>
  )
}

/** A white sheet; x and y are its corner. */
export function Card({ x, y, w, h, dark, rx = 14, children }: { x: number; y: number; w: number; h: number; dark?: boolean; rx?: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className={dark ? styles.dark : flat.paper} width={w} height={h} rx={rx} />
      {children}
    </g>
  )
}

const pills = {
  violet: [styles.pillViolet, 'violet'],
  blue: [styles.pillBlue, 'blue'],
  strong: [styles.pillStrong, 'light'],
  navy: [styles.pillNavy, 'light'],
  white: [styles.pillWhite, undefined],
} as const

/** About as wide as the words, in Manrope 700. */
const widthOf = (text: string, size: number) => text.length * size * (/[A-Z0-9@]{4}|@/.test(text) ? 0.64 : 0.56)

/** A rounded label. With `end`, x is its right edge. */
export function Pill({ x, y, size = 14, tone = 'violet', end, children }: { x: number; y: number; size?: number; tone?: keyof typeof pills; end?: boolean; children: string }) {
  const w = widthOf(children, size) + size * 1.5
  const h = size * 1.8
  const [fill, text] = pills[tone]
  return (
    <g transform={`translate(${end ? x - w : x} ${y})`}>
      <rect className={fill} width={w} height={h} rx={h / 2} />
      <Words x={w / 2} y={h * 0.68} size={size} tone={text} anchor="middle">
        {children}
      </Words>
    </g>
  )
}

/** An icon without a tile; x and y are its middle. */
export function Glyph({ icon: Icon, x, y, size = 22, tone = 'icon' }: { icon: LucideIcon; x: number; y: number; size?: number; tone?: 'icon' | 'iconBlue' | 'iconLight' }) {
  return <Icon className={flat[tone]} x={x - size / 2} y={y - size / 2} size={size} strokeWidth={2.1} />
}

/** One line of a list on the screen: an icon, a name and something at its end. */
export function Row({ x, y, w, h = 44, icon, label, on, at, children }: { x: number; y: number; w: number; h?: number; icon?: LucideIcon; label: string; on?: boolean; at?: number; children?: ReactNode }) {
  const row = (
    <>
      <rect className={on ? styles.rowOn : styles.row} width={w} height={h} rx="10" />
      {icon && <Glyph icon={icon} x={24} y={h / 2} />}
      <Words x={icon ? 44 : 16} y={h / 2 + 5.5} size={15.5}>
        {label}
      </Words>
      {children}
    </>
  )
  return (
    <g transform={`translate(${x} ${y})`}>
      {at === undefined ? (
        row
      ) : (
        <g data-build="pop" data-at={at} data-span="0.16">
          {row}
        </g>
      )}
    </g>
  )
}

/** A question (violet, from the right) or an answer (white, from the left) in a chat. */
export function Bubble({ x, y, w, lines, answer, at, h, children }: { x: number; y: number; w: number; lines?: string[]; answer?: boolean; at: number; h?: number; children?: ReactNode }) {
  const height = h ?? (lines?.length ?? 1) * 22 + 22
  const r = 14
  return (
    <Pop x={x} y={y} at={at}>
      <path
        className={answer ? styles.answer : styles.bubble}
        d={
          answer
            ? `M${r} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${height - r}A${r} ${r} 0 0 1 ${w - r} ${height}H0V${r}A${r} ${r} 0 0 1 ${r} 0Z`
            : `M${r} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${height}H${r}A${r} ${r} 0 0 1 0 ${height - r}V${r}A${r} ${r} 0 0 1 ${r} 0Z`
        }
      />
      {lines?.map((line, i) => (
        <Words key={line} x={16} y={28 + i * 22} size={16} tone={answer ? undefined : 'light'}>
          {line}
        </Words>
      ))}
      {children}
    </Pop>
  )
}

/** A bar that shows how full something is. */
export function Level({ x, y, w, part, blue, at }: { x: number; y: number; w: number; part: number; blue?: boolean; at: number }) {
  return (
    <>
      <rect className={flat.violetSoft} x={x} y={y} width={w} height="10" rx="5" />
      <rect className={blue ? flat.blue : flat.violet} x={x} y={y} width={w * part} height="10" rx="5" data-build="fill" data-at={at} data-span="0.25" />
    </>
  )
}

/** A cardboard box, 60 wide and 52 high; x and y are its corner. */
export function Parcel({ x, y, scale = 1, blue }: { x: number; y: number; scale?: number; blue?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect className={blue ? flat.blueTint : flat.violetTint} width="60" height="52" rx="7" />
      <rect className={blue ? flat.blue : flat.violet} x="23" width="14" height="19" />
      <rect className={flat.white} x="9" y="33" width="20" height="10" rx="2.500" />
    </g>
  )
}

/** The bars of a printed barcode. */
export function Barcode({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const bars = [0, 6, 10, 18, 22, 31, 36, 44, 50, 54, 62, 69, 74, 82, 87, 95]
  return bars.map((bar, i) => <rect key={bar} className={flat.navy} x={x + (bar * w) / 100} y={y} width={(w / 100) * (i % 3 ? 2.6 : 5)} height={h} />)
}

/** Somebody behind a desk, whose top is at y. */
export function AtDesk({ who, x, y, scale = 1.1 }: { who: Name; x: number; y: number; scale?: number }) {
  return <Somebody who={who} x={x} y={y - 113 * scale} scale={scale} />
}

export function Desk({ x = 16, y, w = 508 }: { x?: number; y: number; w?: number }) {
  return <rect className={flat.desk} x={x} y={y} width={w} height="14" rx="7" />
}

/** The back of an open laptop on a desk whose top is at y; x is its middle. */
export function Laptop({ x, y, w = 110 }: { x: number; y: number; w?: number }) {
  return (
    <>
      <rect className={flat.frame} x={x - w / 2} y={y - w * 0.62} width={w} height={w * 0.62} rx="8" />
      <circle className={flat.violetTint} cx={x} cy={y - w * 0.31} r="7" />
      <rect className={flat.violetDark} x={x - w * 0.6} y={y - 5} width={w * 1.2} height="7" rx="3.500" />
    </>
  )
}
