import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { people, Person } from '@/shared/components/ui/People'
import styles from './drawings.module.css'

/** The sheet of a flat drawing. */
export function Canvas({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  return (
    <svg className={styles.drawing} viewBox={`0 0 ${w} ${h}`} focusable="false">
      {children}
    </svg>
  )
}

/** A round-cornered tile with an icon; x and y are its middle. */
export function Tile({ icon: Icon, x, y, at, size = 46, blue }: { icon: LucideIcon; x: number; y: number; at: number; size?: number; blue?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-build="pop" data-at={at} data-span="0.18">
        <rect className={blue ? styles.blue : styles.violet} x={-size / 2} y={-size / 2} width={size} height={size} rx={size * 0.28} />
        <Icon className={styles.iconLight} x={-size * 0.26} y={-size * 0.26} size={size * 0.52} strokeWidth={2.1} />
      </g>
    </g>
  )
}

/** A round mark with a tick. */
export function Tick({ x, y, at }: { x: number; y: number; at: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-build="pop" data-at={at} data-span="0.14">
        <circle r="14" className={styles.mark} />
        <path className={styles.markTick} d="M-5.500 0L-1.500 4.500L6 -4" />
      </g>
    </g>
  )
}

/** A round warning mark. */
export function Warning({ x, y, at }: { x: number; y: number; at: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-build="pop" data-at={at} data-span="0.14">
        <circle r="14" className={styles.warning} />
        <path className={styles.warningSign} d="M0 -6.500V1M0 6.500V6.600" />
      </g>
    </g>
  )
}

/** A browser window. Its content starts 24 below the top. */
export function Page({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className={styles.paper} width={w} height={h} rx="12" />
      <path className={styles.frame} d={`M0 20V12A12 12 0 0 1 12 0H${w - 12}A12 12 0 0 1 ${w} 12V20Z`} />
      {[12, 22, 32].map(dot => (
        <circle key={dot} className={styles.dot} cx={dot} cy="10" r="3" />
      ))}
      {children}
    </g>
  )
}

const bars = {
  navy: styles.navy,
  tint: styles.violetTint,
  soft: styles.violetSoft,
  violet: styles.violet,
  blue: styles.blue,
  blueTint: styles.blueTint,
  white: styles.white,
} as const

/** A rounded bar that stands for a line of text or a button. With `at` it fills from the left. */
export function Bar({ x, y, w, h = 7, tone = 'tint', at }: { x: number; y: number; w: number; h?: number; tone?: keyof typeof bars; at?: number }) {
  const build = at === undefined ? {} : { 'data-build': 'fill', 'data-at': at, 'data-span': 0.14 }
  return <rect className={bars[tone]} x={x} y={y} width={w} height={h} rx={h > 12 ? h * 0.32 : h / 2} {...build} />
}

/** A product: a tinted card with a coloured shape and a price. */
export function Product({ x, y, w = 46, h = 50, blue, at }: { x: number; y: number; w?: number; h?: number; blue?: boolean; at?: number }) {
  const size = Math.min(w, h) * 0.42
  const build = at === undefined ? {} : { 'data-build': 'pop', 'data-at': at, 'data-span': 0.14 }
  return (
    <g transform={`translate(${x} ${y})`}>
      <g {...build}>
        <rect className={blue ? styles.blueSoft : styles.violetSoft} width={w} height={h} rx="8" />
        <rect className={blue ? styles.blue : styles.violet} x={(w - size) / 2} y={h * 0.16} width={size} height={size} rx={size * 0.28} />
        <rect className={blue ? styles.blueTint : styles.violetTint} x={w * 0.2} y={h * 0.74} width={w * 0.6} height="5" rx="2.500" />
      </g>
    </g>
  )
}

/** A shop front with a striped awning, 110 wide and 92 high. */
export function ShopFront({ x, y, scale = 1, blue }: { x: number; y: number; scale?: number; blue?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect className={styles.paper} x="6" y="22" width="98" height="70" rx="5" />
      <rect className={styles.glass} x="15" y="46" width="40" height="30" rx="3" />
      <rect className={styles.navy} x="66" y="46" width="26" height="46" rx="3" />
      <circle className={styles.white} cx="86" cy="70" r="2" />
      {Array.from({ length: 5 }, (_, i) => (
        <path key={i} className={i % 2 ? styles.awningWhite : blue ? styles.blue : styles.violet} d={`M${i * 22} 14H${i * 22 + 22}V32A11 9 0 0 1 ${i * 22} 32Z`} />
      ))}
      <rect className={styles.frame} x="22" y="0" width="66" height="15" rx="4" />
      <rect className={styles.white} x="36" y="5" width="38" height="5" rx="2.500" />
    </g>
  )
}

/** Somebody of the team, cut off at the shoulders; x and y are the middle of the face. */
export function Somebody({ who, x, y, scale = 1 }: { who: keyof typeof people; x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Person look={people[who]} />
    </g>
  )
}

/**
 * One part of a drawing that belongs to a list of points. It gets a frame while its point in the text is on. A solid part shows its
 * empty box from the beginning, so the drawing is never blank.
 */
export function Area({ point, x, y, w, h, solid, children }: { point: number; x: number; y: number; w: number; h: number; solid?: boolean; children: ReactNode }) {
  return (
    <g data-point={point}>
      {solid && <rect className={styles.violetSoft} x={x + 4} y={y + 4} width={w - 8} height={h - 8} rx="12" />}
      <g data-build="pop" data-at={point + 0.1} data-span="0.6">
        {children}
      </g>
      <rect className={styles.area} x={x} y={y} width={w} height={h} rx="14" />
    </g>
  )
}

/** A printed invoice, 60 wide and 78 high. */
export function Invoice({ x, y, scale = 1, at, blue }: { x: number; y: number; scale?: number; at?: number; blue?: boolean }) {
  const build = at === undefined ? {} : { 'data-build': 'pop', 'data-at': at, 'data-span': 0.18 }
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g {...build}>
        <path className={styles.paper} d="M0 8A8 8 0 0 1 8 0H44L60 16V70A8 8 0 0 1 52 78H8A8 8 0 0 1 0 70Z" />
        <path className={blue ? styles.blueTint : styles.violetTint} d="M44 0L60 16H50A6 6 0 0 1 44 10Z" />
        <rect className={blue ? styles.blue : styles.violet} x="10" y="12" width="20" height="8" rx="4" />
        {[30, 41, 52].map((line, i) => (
          <g key={line}>
            <rect className={styles.violetSoft} x="10" y={line} width={[22, 16, 20][i]} height="5" rx="2.500" />
            <rect className={blue ? styles.blueTint : styles.violetTint} x="38" y={line} width="12" height="5" rx="2.500" />
          </g>
        ))}
        <rect className={styles.navy} x="32" y="63" width="18" height="6" rx="3" />
      </g>
    </g>
  )
}
