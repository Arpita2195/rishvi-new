import { ArrowUp, Bug, FileText, PenTool, Plug, Search, ShoppingBag, SlidersHorizontal, Wrench } from 'lucide-react'
import type { ReactNode } from 'react'
import { Portrait } from '@/shared/components/ui/People'
import styles from './drawings.module.css'

/** The seven small drawings of the WordPress services. */
function Small({ children }: { children: ReactNode }) {
  return (
    <svg className={styles.drawing} viewBox="0 0 300 150" focusable="false">
      {children}
    </svg>
  )
}

function Tile({ icon: Icon, x, y, at, size = 46, blue }: { icon: typeof Search; x: number; y: number; at: number; size?: number; blue?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-build="pop" data-at={at} data-span="0.18">
        <rect className={blue ? styles.blue : styles.violet} x={-size / 2} y={-size / 2} width={size} height={size} rx={size * 0.28} />
        <Icon className={styles.iconLight} x={-size * 0.26} y={-size * 0.26} size={size * 0.52} strokeWidth={2.1} />
      </g>
    </g>
  )
}

function Tick({ x, y, at }: { x: number; y: number; at: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-build="pop" data-at={at} data-span="0.14">
        <circle r="14" className={styles.mark} />
        <path className={styles.markTick} d="M-5.500 0L-1.500 4.500L6 -4" />
      </g>
    </g>
  )
}

/** The website climbs to the first place of the results. */
export function SeoScene() {
  return (
    <Small>
      <rect className={styles.paper} x="50" y="8" width="200" height="32" rx="16" />
      <Search className={styles.icon} x="62" y="15" size={18} strokeWidth={2.4} />
      <rect className={styles.violetTint} x="90" y="21" width="92" height="7" rx="3.500" data-build="fill" data-at="0.05" data-span="0.25" />
      {[86, 120].map(y => (
        <g key={y}>
          <rect className={styles.paper} x="50" y={y} width="200" height="27" rx="9" />
          <rect className={styles.violetSoft} x="62" y={y + 10} width="110" height="7" rx="3.500" />
        </g>
      ))}
      <g data-build="move" data-y="68" data-at="0.35" data-span="0.4">
        <rect className={styles.violet} x="42" y="50" width="216" height="30" rx="10" />
        <rect className={styles.white} x="56" y="61" width="120" height="8" rx="4" />
        <ArrowUp className={styles.iconLight} x="228" y="55" size={20} strokeWidth={2.6} />
      </g>
    </Small>
  )
}

/** Questions get answers. */
export function SupportScene() {
  return (
    <Small>
      <Portrait id="wp-support" who="noah" x={70} y={78} r={44} />
      <g data-build="pop" data-at="0.1" data-span="0.2">
        <path className={styles.paper} d="M134 18H262A12 12 0 0 1 274 30V58A12 12 0 0 1 262 70H148L132 80V30A12 12 0 0 1 134 18Z" />
        <rect className={styles.violetTint} x="150" y="34" width="98" height="8" rx="4" />
        <rect className={styles.violetTint} x="150" y="50" width="64" height="8" rx="4" />
      </g>
      <g data-build="pop" data-at="0.45" data-span="0.2">
        <path className={styles.blue} d="M158 88H262A12 12 0 0 1 274 100V136L260 128H158A12 12 0 0 1 146 116V100A12 12 0 0 1 158 88Z" />
        <rect className={styles.white} x="162" y="104" width="72" height="8" rx="4" />
      </g>
      <Tick x={274} y={86} at={0.76} />
    </Small>
  )
}

/** A curve and its handles become a page. */
export function DesignScene() {
  return (
    <Small>
      <rect className={styles.paper} x="54" y="14" width="192" height="124" rx="12" />
      <path className={styles.blueSoft} d="M66 126C96 60 130 126 160 82C184 48 210 60 234 38V126Z" />
      <path className={styles.curve} d="M66 126C96 60 130 126 160 82C184 48 210 60 234 38" pathLength={1} data-build="draw" data-at="0.08" data-span="0.55" />
      <path className={styles.outline} d="M130 112L190 52" />
      {[[130, 112], [190, 52]].map(([x = 0, y = 0]) => (
        <rect key={x} className={styles.blue} x={x - 5} y={y - 5} width="10" height="10" rx="3" />
      ))}
      <circle className={styles.mark} cx="160" cy="82" r="8" />
      <Tile icon={PenTool} x={244} y={34} at={0.6} />
    </Small>
  )
}

/** A plugin clicks into the website. */
export function CustomizationScene() {
  return (
    <Small>
      <rect className={styles.paper} x="28" y="20" width="142" height="112" rx="12" />
      {[48, 76, 104].map((y, i) => (
        <g key={y}>
          <path className={styles.track} d={`M46 ${y}H152`} />
          <circle className={i === 1 ? styles.blue : styles.violet} cx={[122, 78, 106][i]} cy={y} r="8" data-build="move" data-x={[-60, 50, -40][i]} data-at={0.08 + i * 0.12} data-span="0.36" />
        </g>
      ))}
      <path className={styles.curve} d="M170 76H214" pathLength={1} data-build="draw" data-at="0.5" data-span="0.2" />
      <Tile icon={Plug} x={240} y={76} at={0.64} size={58} blue />
      <Tile icon={SlidersHorizontal} x={170} y={22} at={0.02} size={34} />
    </Small>
  )
}

/** Content from WordPress and products from the shop come together on one page. */
export function ModuleScene() {
  return (
    <Small>
      <path className={styles.curve} d="M74 44C116 44 108 76 128 76M74 110C116 110 108 76 128 76" pathLength={1} data-build="draw" data-at="0.2" data-span="0.3" />
      <Tile icon={FileText} x={50} y={42} at={0.04} />
      <Tile icon={ShoppingBag} x={50} y={110} at={0.12} blue />
      <rect className={styles.paper} x="130" y="14" width="142" height="124" rx="12" />
      <path className={styles.frame} d="M130 32V26A12 12 0 0 1 142 14H260A12 12 0 0 1 272 26V32Z" />
      <g data-build="fill" data-at="0.46" data-span="0.18">
        <rect className={styles.violet} x="146" y="46" width="80" height="9" rx="4.500" />
        <rect className={styles.violetTint} x="146" y="62" width="110" height="6" rx="3" />
      </g>
      {[0, 1, 2].map(i => (
        <rect key={i} className={i === 1 ? styles.blue : styles.blueTint} x={146 + i * 38} y="82" width="32" height="40" rx="7" data-build="pop" data-at={0.62 + i * 0.09} data-span="0.14" />
      ))}
    </Small>
  )
}

/** The shield keeps out the bugs and goes up a version. */
export function UpgradeScene() {
  return (
    <Small>
      <path className={styles.alert} d="M24 34L104 60M20 108L104 90M276 34L196 60M280 108L196 90" />
      {[[26, 30], [22, 112], [274, 30], [278, 112]].map(([x = 0, y = 0], i) => (
        <Bug key={i} className={styles.iconMuted} x={x - 12} y={y - 12} size={24} strokeWidth={2} />
      ))}
      <path className={styles.shield} d="M150 10L202 28V74C202 106 180 128 150 140C120 128 98 106 98 74V28Z" />
      <g data-build="move" data-y="26" data-at="0.2" data-span="0.45">
        <ArrowUp className={styles.iconLight} x="124" y="46" size={52} strokeWidth={2.6} />
      </g>
      <Tick x={200} y={128} at={0.7} />
    </Small>
  )
}

/** A broken page is repaired. */
export function MaintenanceScene() {
  return (
    <Small>
      <rect className={styles.paper} x="46" y="16" width="208" height="120" rx="12" />
      <path className={styles.frame} d="M46 36V28A12 12 0 0 1 58 16H242A12 12 0 0 1 254 28V36Z" />
      <rect className={styles.violetSoft} x="64" y="52" width="84" height="66" rx="9" />
      <path className={styles.violetTint} d="M64 109V104L92 76L110 96L122 86L148 112A9 9 0 0 1 139 118H73A9 9 0 0 1 64 109Z" data-build="pop" data-at="0.2" data-span="0.2" />
      {[58, 76, 94].map((y, i) => (
        <rect key={y} className={i ? styles.violetTint : styles.navy} x="162" y={y} width={[70, 76, 54][i]} height="8" rx="4" data-build="fill" data-at={0.36 + i * 0.1} data-span="0.16" />
      ))}
      <Tile icon={Wrench} x={250} y={118} at={0.04} blue />
      <Tick x={148} y={54} at={0.74} />
    </Small>
  )
}
