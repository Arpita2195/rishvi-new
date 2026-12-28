import {
  Blocks,
  Check,
  CreditCard,
  GraduationCap,
  Puzzle,
  ShoppingCart,
  Users,
  Webhook,
  type LucideIcon,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { people, Person, Portrait } from '@/shared/components/ui/People'
import { cx } from '@/shared/lib/cx'
import styles from './scenes.module.css'

function Scene({ children }: { children: ReactNode }) {
  return (
    <svg className={styles.scene} viewBox="0 0 380 156" focusable="false">
      {children}
    </svg>
  )
}

interface TileProps {
  icon: LucideIcon
  x: number
  y: number
  at: number
  size?: number
  strong?: boolean
}

/** A small square with an icon that pops up. */
function Tile({ icon: Icon, x, y, at, size = 40, strong }: TileProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-build="pop" data-at={at} data-span="0.18">
        <rect
          className={strong ? styles.strong : styles.paper}
          x={-size / 2}
          y={-size / 2}
          width={size}
          height={size}
          rx={size * 0.3}
        />
        <Icon
          className={strong ? styles.iconLight : styles.icon}
          x={-size * 0.26}
          y={-size * 0.26}
          size={size * 0.52}
          strokeWidth={2}
        />
      </g>
    </g>
  )
}

function Window({ x, y, width, height }: { x: number; y: number; width: number; height: number }) {
  return (
    <g>
      <rect className={styles.paper} x={x} y={y} width={width} height={height} rx="10" />
      <path
        className={styles.bar}
        d={`M${x} ${y + 16}V${y + 10}A10 10 0 0 1 ${x + 10} ${y}H${x + width - 10}A10 10 0 0 1 ${x + width} ${y + 10}V${y + 16}Z`}
      />
      {[11, 20, 29].map(dot => (
        <circle key={dot} className={styles.dot} cx={x + dot} cy={y + 8} r="2.4" />
      ))}
    </g>
  )
}

/** The modules drop into the new system one by one, until it is ready. */
export function Implementation() {
  const colours = [styles.violet, styles.blue, styles.violetTint, styles.blueTint, styles.violet, styles.blue]
  return (
    <Scene>
      <Window x={96} y={18} width={188} height={124} />
      {colours.map((colour, i) => (
        <g key={i} data-build="move" data-y="-26" data-at={(0.06 + i * 0.1).toFixed(2)} data-span="0.2">
          <g data-build="pop" data-at={(0.06 + i * 0.1).toFixed(2)} data-span="0.14">
            <rect className={colour} x={110 + (i % 3) * 55} y={44 + Math.floor(i / 3) * 35} width="50" height="30" rx="7" />
            <path className={styles.onColour} d={`M${119 + (i % 3) * 55} ${59 + Math.floor(i / 3) * 35}h20`} />
          </g>
        </g>
      ))}
      <rect className={styles.soft} x="110" y="119" width="160" height="9" rx="4.500" />
      <rect className={styles.gradient} x="110" y="119" width="160" height="9" rx="4.500" data-build="fill" data-at="0.1" data-span="0.65" />
      <Tile icon={Check} x={284} y={124} at={0.76} size={38} strong />
    </Scene>
  )
}

/** Moving the controls on the left changes the page on the right. */
export function Customization() {
  return (
    <Scene>
      <rect className={styles.paper} x="52" y="28" width="124" height="104" rx="12" />
      {[
        { y: 54, end: 142, from: -58 },
        { y: 80, end: 96, from: 50 },
        { y: 106, end: 126, from: -36 },
      ].map(({ y, end, from }, i) => (
        <g key={y}>
          <path className={styles.track} d={`M72 ${y}H156`} />
          <circle
            className={i === 1 ? styles.knobBlue : styles.knob}
            cx={end}
            cy={y}
            r="8"
            data-build="move"
            data-x={from}
            data-at={0.1 + i * 0.12}
            data-span="0.4"
          />
        </g>
      ))}
      <path className={styles.link} d="M176 80H206" pathLength={1} data-build="draw" data-at="0.15" data-span="0.15" />
      <Window x={206} y={18} width={126} height={122} />
      <rect className={styles.violet} x="218" y="44" width="102" height="22" rx="6" data-build="fill" data-at="0.28" data-span="0.25" />
      <rect className={styles.blueTint} x="218" y="74" width="46" height="52" rx="6" data-build="grow" data-at="0.42" data-span="0.25" />
      {[80, 94, 108].map((y, i) => (
        <rect
          key={y}
          className={styles.violetTint}
          x="274"
          y={y}
          width={[46, 34, 42][i]}
          height="7"
          rx="3.500"
          data-build="fill"
          data-at={0.52 + i * 0.08}
          data-span="0.16"
        />
      ))}
      <Tile icon={Puzzle} x={332} y={128} at={0.76} size={38} strong />
    </Scene>
  )
}

/** The shop, the customers, the payments and other software join one system. */
export function Integration() {
  const partners = [
    { icon: ShoppingCart, x: 74, y: 42, line: 'M160 66C126 66 130 42 96 42' },
    { icon: Users, x: 306, y: 42, line: 'M220 66C254 66 250 42 284 42' },
    { icon: CreditCard, x: 74, y: 114, line: 'M160 90C126 90 130 114 96 114' },
    { icon: Webhook, x: 306, y: 114, line: 'M220 90C254 90 250 114 284 114' },
  ]
  return (
    <Scene>
      <circle className={styles.halo} cx="190" cy="78" r="56" />
      {partners.map(({ icon, x, y, line }, i) => (
        <g key={line}>
          <path className={styles.link} d={line} pathLength={1} data-build="draw" data-at={0.2 + i * 0.12} data-span="0.25" />
          <Tile icon={icon} x={x} y={y} at={0.36 + i * 0.12} size={46} />
        </g>
      ))}
      <Tile icon={Blocks} x={190} y={78} at={0.04} size={64} strong />
    </Scene>
  )
}

/** Every record moves from the old system to the same place in the new one. */
export function Migration() {
  const rows = [46, 70, 94, 118]
  return (
    <Scene>
      <rect className={styles.old} x="42" y="28" width="112" height="106" rx="8" />
      <path className={styles.oldLine} d="M42 42H154" />
      {rows.slice(0, 4).map(y => (
        <rect key={y} className={styles.ghost} x="54" y={y + 3} width="88" height="13" rx="4" />
      ))}
      <path className={styles.arrow} d="M168 81H206M196 71L206 81L196 91" />
      <Window x={222} y={18} width={120} height={122} />
      {rows.map((y, i) => (
        <g key={y} data-build="move" data-x="-184" data-y="5" data-at={(0.05 + i * 0.16).toFixed(2)} data-span="0.32">
          <rect className={i % 2 ? styles.blue : styles.violet} x="238" y={y - 2} width="88" height="13" rx="4" />
          <circle className={styles.white} cx="246" cy={y + 4.5} r="2.500" />
          <path className={styles.onColourThin} d={`M254 ${y + 4.5}h34`} />
        </g>
      ))}
      <Tile icon={Check} x={342} y={128} at={0.82} size={38} strong />
    </Scene>
  )
}

/** A trainer explains the system to three people. */
export function Training() {
  return (
    <Scene>
      <rect className={styles.paper} x="150" y="16" width="176" height="86" rx="10" />
      {[40, 55, 70].map((y, i) => (
        <g key={y}>
          <circle className={i === 1 ? styles.blue : styles.violet} cx="168" cy={y} r="4" data-build="pop" data-at={0.14 + i * 0.14} data-span="0.1" />
          <rect className={styles.violetTint} x="180" y={y - 3.5} width={[62, 48, 56][i]} height="7" rx="3.500" data-build="fill" data-at={0.18 + i * 0.14} data-span="0.16" />
        </g>
      ))}
      {[20, 32, 46].map((height, i) => (
        <rect key={height} className={i === 1 ? styles.blueTint : styles.blue} x={264 + i * 16} y={86 - height} width="11" height={height} rx="3" data-build="grow" data-at={0.34 + i * 0.1} data-span="0.2" />
      ))}
      <g transform="translate(92 62) scale(0.84)">
        <Person look={people.lena} />
      </g>
      <Tile icon={GraduationCap} x={326} y={24} at={0.7} size={40} strong />
      {(['noah', 'maya', 'sam'] as const).map((who, i) => (
        <g key={who} data-build="pop" data-at={0.5 + i * 0.12} data-span="0.16">
          <circle className={styles.white} cx={190 + i * 48} cy="122" r="23" />
          <Portrait id={`training-${who}`} who={who} x={190 + i * 48} y={122} r={20} />
        </g>
      ))}
    </Scene>
  )
}

/** The lens finds the knot in the process; the new way goes straight through. */
export function Consulting() {
  return (
    <Scene>
      <path
        className={styles.knot}
        d="M66 104C104 104 112 46 152 50C196 54 206 108 172 108C140 108 150 46 196 46C240 46 236 112 206 104C180 96 214 52 250 58C284 64 276 104 314 104"
      />
      <path className={styles.way} d="M66 104H296" pathLength={1} data-build="draw" data-at="0.5" data-span="0.4" />
      <path className={styles.wayHead} d="M290 94L302 104L290 114" data-build="pop" data-at="0.86" data-span="0.12" />
      <circle className={styles.node} cx="66" cy="104" r="11" />
      <circle className={cx(styles.node, styles.nodeEnd)} cx="322" cy="104" r="14" />
      <path className={styles.nodeTick} d="M316 104L320.500 108.500L328.500 100" pathLength={1} data-build="draw" data-at="0.9" data-span="0.1" />
      <g data-build="move" data-x="-84" data-y="-14" data-at="0.05" data-span="0.45">
        <path className={styles.handle} d="M222 100L244 126" />
        <circle className={styles.lens} cx="196" cy="70" r="37" />
        <path className={styles.shine} d="M174 60A25 25 0 0 1 190 46" />
      </g>
    </Scene>
  )
}
