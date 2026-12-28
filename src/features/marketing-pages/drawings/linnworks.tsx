import { AppWindow, Bot, Calculator, FileText, Headset, Landmark, PackageCheck, Plug, Plus, Printer, Settings, ShoppingCart, Sparkles, Store, Truck, Warehouse, Zap } from 'lucide-react'
import type { ReactNode } from 'react'
import { Portrait } from '@/shared/components/ui/People'
import { drawingStyles as styles, Bar, Canvas, Page, Tick, Tile } from '@/shared/components/ui/FlatDrawing'

// The small drawings of the Linnworks services, in page order.

const Small = (props: { children: ReactNode }) => <Canvas w={300} h={140} {...props} />

/** An order takes one of two ways. */
export function WorkflowScene() {
  return (
    <Small>
      <path className={styles.track} d="M46 70H130M150 70C190 70 180 32 236 32M150 70C190 70 180 108 236 108" />
      <path className={styles.curve} d="M46 70H130M150 70C190 70 180 32 236 32M150 70C190 70 180 108 236 108" pathLength={1} data-build="draw" data-at="0" data-span="0.7" />
      <Tile icon={ShoppingCart} x={46} y={70} at={0} size={52} />
      <rect className={styles.navy} x="124" y="50" width="40" height="40" rx="9" transform="rotate(45 144 70)" />
      <circle className={styles.white} cx="144" cy="70" r="6" />
      <Tile icon={PackageCheck} x={250} y={34} at={0.4} blue />
      <Tile icon={Truck} x={250} y={106} at={0.55} />
    </Small>
  )
}

/** Lines of code turn into a report. */
export function SqlScene() {
  return (
    <Small>
      <rect className={styles.frame} x="16" y="16" width="156" height="108" rx="13" />
      {[
        [32, 34, 40, 'blueTint'], [80, 34, 66, 'tint'], [44, 54, 84, 'white'], [44, 74, 58, 'blueTint'], [110, 74, 36, 'tint'], [32, 94, 76, 'tint'],
      ].map(([x, y, w, tone], i) => (
        <Bar key={i} x={x as number} y={y as number} w={w as number} tone={tone as 'tint'} at={i * 0.08} />
      ))}
      <rect className={styles.paper} x="150" y="34" width="132" height="92" rx="13" />
      {[22, 36, 30, 54].map((h, i) => (
        <rect key={i} className={i % 2 ? styles.blue : styles.violet} x={168 + i * 26} y={112 - h} width="17" height={h} rx="4" data-build="grow" data-at={0.4 + i * 0.1} data-span="0.2" />
      ))}
    </Small>
  )
}

/** One start, and the tasks are done. */
export function MacroScene() {
  return (
    <Small>
      {[14, 54, 94].map((y, i) => (
        <g key={y}>
          <path className={styles.curve} d={`M76 70C104 70 96 ${y + 16} 124 ${y + 16}`} pathLength={1} data-build="draw" data-at={i * 0.1} data-span="0.3" />
          <rect className={styles.paper} x="122" y={y} width="156" height="32" rx="10" />
          <Bar x={138} y={y + 13} w={[82, 64, 92][i] ?? 0} />
          <Tick x={262} y={y + 16} at={0.4 + i * 0.14} />
        </g>
      ))}
      <Tile icon={Zap} x={48} y={70} at={0} size={66} />
    </Small>
  )
}

/** The label comes out of the printer, and the parcel leaves. */
export function LabelScene() {
  return (
    <Small>
      <path className={styles.route} d="M130 100H214" />
      <g data-build="move" data-y="40" data-at="0" data-span="0.5">
        <rect className={styles.paper} x="42" y="8" width="84" height="80" rx="8" />
        <Bar x={54} y={20} w={42} h={8} tone="navy" />
        <Bar x={54} y={35} w={58} h={6} />
        {[0, 7, 11, 19, 25, 30, 38, 45, 50, 56].map((x, i) => (
          <rect key={x} className={styles.navy} x={54 + x} y="50" width={i % 3 ? 3 : 5} height="22" />
        ))}
      </g>
      <rect className={styles.violet} x="22" y="76" width="124" height="52" rx="14" />
      <rect className={styles.violetDark} x="34" y="76" width="100" height="8" rx="4" />
      <Printer className={styles.iconLight} x="70" y="90" size={28} strokeWidth={2} />
      <Tile icon={Truck} x={244} y={98} at={0.45} size={62} blue />
      <Tick x={272} y={68} at={0.75} />
    </Small>
  )
}

/** Shops, books and carriers meet in one place. */
export function ConnectedScene() {
  const ways = 'M56 34C100 34 100 70 150 70M56 106C100 106 100 70 150 70M244 34C200 34 200 70 150 70M244 106C200 106 200 70 150 70'
  return (
    <Small>
      <path className={styles.track} d={ways} />
      <path className={styles.curve} d={ways} pathLength={1} data-build="draw" data-at="0" data-span="0.7" />
      <Tile icon={Store} x={50} y={34} at={0} />
      <Tile icon={ShoppingCart} x={50} y={106} at={0.12} blue />
      <Tile icon={Calculator} x={250} y={34} at={0.24} blue />
      <Tile icon={Truck} x={250} y={106} at={0.36} />
      <rect className={styles.frame} x="114" y="34" width="72" height="72" rx="20" />
      <Plug className={styles.iconLight} x="133" y="53" size={34} strokeWidth={2} />
    </Small>
  )
}

/** The rules are switched on. */
export function RulesScene() {
  return (
    <Small>
      {[12, 54, 96].map((y, i) => (
        <g key={y}>
          <rect className={styles.paper} x="30" y={y} width="240" height="34" rx="11" />
          <rect className={i % 2 ? styles.blue : styles.violet} x="42" y={y + 9} width="16" height="16" rx="5" />
          <Bar x={70} y={y + 14} w={[62, 80, 50][i] ?? 0} />
          <Bar x={[142, 160, 130][i] ?? 0} y={y + 14} w={34} tone="blueTint" />
          <rect className={styles.violetTint} x="220" y={y + 8} width="36" height="18" rx="9" />
          <rect className={styles.violet} x="220" y={y + 8} width="36" height="18" rx="9" data-build="fill" data-at={0.2 + i * 0.2} data-span="0.2" />
          <circle className={styles.white} cx="247" cy={y + 17} r="6.500" data-build="move" data-x="-18" data-at={0.2 + i * 0.2} data-span="0.2" />
        </g>
      ))}
    </Small>
  )
}

/** What was sold, and what comes next. */
export function ForecastScene() {
  return (
    <Small>
      <rect className={styles.paper} x="22" y="12" width="256" height="116" rx="14" />
      <path className={styles.blueSoft} d="M38 112V92C62 84 74 98 98 78S140 74 160 60V112Z" />
      <path className={styles.curve} d="M38 92C62 84 74 98 98 78S140 74 160 60" pathLength={1} data-build="draw" data-at="0" data-span="0.4" />
      <path className={styles.route} d="M160 60C186 46 200 54 218 40S248 32 262 26" />
      <circle className={styles.mark} cx="160" cy="60" r="8" />
      <Tile icon={Bot} x={222} y={88} at={0.4} size={54} blue />
      <g data-build="pop" data-at="0.7" data-span="0.2">
        <Sparkles className={styles.icon} x="178" y="66" size={22} strokeWidth={2.2} />
      </g>
    </Small>
  )
}

/** A new app beside the standard ones. */
export function AppsScene() {
  return (
    <Small>
      <Page x={34} y={8} w={232} h={124}>
        {[0, 1, 2, 3, 4, 5].map(i => (
          <rect key={i} className={i % 2 ? styles.blueSoft : styles.violetSoft} x={16 + (i % 3) * 42} y={34 + Math.floor(i / 3) * 42} width="34" height="34" rx="10" />
        ))}
        <rect className={styles.slot} x="146" y="34" width="70" height="76" rx="14" />
      </Page>
      <Tile icon={AppWindow} x={215} y={80} at={0.3} size={68} />
      <g transform="translate(250 46)">
        <g data-build="pop" data-at="0.7" data-span="0.2">
          <circle r="14" className={styles.mark} />
          <Plus className={styles.iconLight} x={-9} y={-9} size={18} strokeWidth={3} />
        </g>
      </g>
    </Small>
  )
}

/** The shelves fill up. */
export function ShelvesScene() {
  return (
    <Small>
      {[[36, 30], [66, 34], [106, 26], [138, 32]].map(([x = 0, s = 0], i) => (
        <rect key={x} className={i % 2 ? styles.blue : styles.violet} x={x} y={62 - s} width={s - 4} height={s} rx="5" data-build="pop" data-at={i * 0.1} data-span="0.2" />
      ))}
      {[[36, 26], [68, 32], [104, 34], [142, 28]].map(([x = 0, s = 0], i) => (
        <rect key={x} className={i % 2 ? styles.violetTint : styles.blueTint} x={x} y={118 - s} width={s - 2} height={s} rx="5" data-build="pop" data-at={0.3 + i * 0.1} data-span="0.2" />
      ))}
      <path className={styles.connection} d="M24 14V130M180 14V130" />
      <rect className={styles.navy} x="20" y="62" width="164" height="7" rx="3.500" />
      <rect className={styles.navy} x="20" y="118" width="164" height="7" rx="3.500" />
      <Tile icon={Warehouse} x={240} y={52} at={0.1} size={58} />
      <rect className={styles.white} x="204" y="98" width="74" height="12" rx="6" />
      <Bar x={204} y={98} w={56} h={12} tone="blue" at={0.6} />
    </Small>
  )
}

/** Orders and invoices go from one system to the other. */
export function LedgerScene() {
  return (
    <Small>
      <path className={styles.curve} d="M108 52H192M192 52L182 44M192 52L182 60" pathLength={1} data-build="draw" data-at="0" data-span="0.4" />
      <path className={styles.curve} d="M192 90H108M108 90L118 82M108 90L118 98" pathLength={1} data-build="draw" data-at="0.4" data-span="0.4" />
      {[20, 196].map((x, side) => (
        <g key={x}>
          <rect className={styles.paper} x={x} y="12" width="84" height="116" rx="12" />
          {[74, 90, 106].map((y, i) => (
            <Bar key={y} x={x + 14} y={y} w={[56, 40, 50][i] ?? 0} tone={side ? 'blueTint' : 'tint'} at={0.2 + side * 0.2 + i * 0.1} />
          ))}
        </g>
      ))}
      <Tile icon={FileText} x={62} y={42} at={0} size={40} />
      <Tile icon={Landmark} x={238} y={42} at={0.1} size={40} blue />
    </Small>
  )
}

/** Somebody stays with you while the business grows. */
export function OngoingScene() {
  return (
    <Small>
      <Portrait id="linnworks-ongoing" who="noah" x={76} y={70} r={56} />
      <Tile icon={Headset} x={128} y={112} at={0.1} size={42} blue />
      <rect className={styles.paper} x="158" y="20" width="126" height="100" rx="14" />
      <path className={styles.curve} d="M174 100C200 96 206 76 226 72S252 48 268 40" pathLength={1} data-build="draw" data-at="0.1" data-span="0.6" />
      <Tile icon={Settings} x={184} y={46} at={0.3} size={32} />
      <Tick x={270} y={38} at={0.7} />
    </Small>
  )
}
