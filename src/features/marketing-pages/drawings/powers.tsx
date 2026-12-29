import {
  AppWindow,
  Bot,
  BrainCircuit,
  ClipboardList,
  Cloud,
  Database,
  FileImage,
  FileText,
  FlaskConical,
  KeyRound,
  Layers,
  Lightbulb,
  ListChecks,
  MapPinned,
  MessageCircle,
  Plug,
  Receipt,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { moveTo, toPixels } from '@/shared/components/ui/Isometric'
import { Portrait } from '@/shared/components/ui/People'
import { cx } from '@/shared/lib/cx'
import { drawingStyles as styles, Bar, Canvas, Invoice, Page, Somebody, Tick, Tile, Warning } from '@/shared/components/ui/FlatDrawing'
import { Block, Drop, Flat, Floor, toPath } from './iso'

// The drawings of the five Power pages, in page order.

/** AI reads a document, finds what matters and puts it where it belongs. */
export function AiReaderScene() {
  return (
    <Canvas w={520} h={320}>
      <Invoice x={22} y={150} scale={1.05} />
      <Invoice x={8} y={92} scale={1.05} blue />
      <Invoice x={36} y={206} scale={1.05} blue />
      <path className={styles.dashes} d="M108 160H150" />

      <rect className={styles.paper} x="152" y="14" width="196" height="290" rx="16" />
      <Bar x={172} y={36} w={76} h={12} tone="navy" />
      <Bar x={172} y={62} w={156} tone="soft" />
      <Bar x={172} y={78} w={126} tone="soft" />
      {[104, 156, 208].map((y, i) => (
        <g key={y}>
          <rect className={i === 1 ? styles.blueSoft : styles.violetSoft} x="168" y={y} width="164" height="40" rx="9" />
          <rect className={i === 1 ? styles.blue : styles.violet} x="168" y={y} width="6" height="40" rx="3" data-build="grow" data-at={0.1 + i * 0.18} data-span="0.12" />
          <Bar x={184} y={y + 10} w={46} h={6} tone={i === 1 ? 'blueTint' : 'tint'} />
          <Bar x={184} y={y + 23} w={[92, 112, 74][i] ?? 0} h={8} tone="navy" at={0.12 + i * 0.18} />
        </g>
      ))}
      <Bar x={172} y={264} w={140} tone="soft" />
      <Bar x={172} y={280} w={96} tone="soft" />
      {/* The reading line */}
      <g data-build="move" data-y="-138" data-at="0.05" data-span="0.55">
        <rect className={styles.violet} x="140" y="252" width="220" height="5" rx="2.500" />
      </g>
      <Tile icon={Sparkles} x={348} y={26} at={0.2} size={56} />

      {[
        { icon: FileText, y: 90, from: 124 },
        { icon: Receipt, y: 176, from: 176 },
        { icon: FileImage, y: 262, from: 228 },
      ].map(({ icon, y, from }, i) => {
        const way = `M336 ${from}C364 ${from} 362 ${y} 388 ${y}`
        return (
          <g key={y}>
            <path className={styles.track} d={way} />
            <path className={i === 1 ? styles.curveBlue : styles.curve} d={way} pathLength={1} data-build="draw" data-at={0.3 + i * 0.14} data-span="0.2" />
            <rect className={styles.paper} x="388" y={y - 35} width="124" height="70" rx="14" />
            <Tile icon={icon} x={420} y={y} at={0.45 + i * 0.14} size={42} blue={i === 1} />
            <Bar x={450} y={y - 11} w={46} h={8} tone="navy" />
            <Bar x={450} y={y + 5} w={36} />
            <Tick x={508} y={y - 32} at={0.55 + i * 0.14} />
          </g>
        )
      })}
    </Canvas>
  )
}

/** Data becomes a forecast that somebody can act on. */
export function AiInsightsScene() {
  return (
    <Canvas w={520} h={320}>
      <Page x={128} y={14} w={376} h={242}>
        <Bar x={18} y={36} w={90} h={10} tone="navy" />
        <rect className={styles.blueSoft} x="222" y="60" width="136" height="164" rx="12" />
        {[48, 64, 58, 82, 96].map((h, i) => (
          <rect key={h} className={i % 2 ? styles.blueTint : styles.violetTint} x={26 + i * 38} y={224 - h} width="24" height={h} rx="5" data-build="grow" data-at={i * 0.06} data-span="0.3" />
        ))}
        {[116, 138, 154].map((h, i) => (
          <rect key={h} className={i % 2 ? styles.blue : styles.violet} x={236 + i * 38} y={224 - h} width="24" height={h} rx="5" data-build="grow" data-at={0.4 + i * 0.08} data-span="0.25" />
        ))}
        <path className={styles.curve} d="M36 164C70 150 90 152 114 150S160 124 190 112S238 92 264 84S310 58 340 46" pathLength={1} data-build="draw" data-at="0.15" data-span="0.6" />
      </Page>
      <Tile icon={BrainCircuit} x={482} y={42} at={0.6} size={66} />
      <Somebody who="maya" x={96} y={182} scale={1.12} />
      <rect className={styles.desk} x="8" y="304" width="504" height="12" rx="6" />
      <path className={styles.frame} d="M150 304L158 258A8 8 0 0 1 166 251H246A8 8 0 0 1 254 259L248 304Z" />
      <circle className={styles.violetTint} cx="202" cy="279" r="7" />
      <g data-build="pop" data-at="0.7" data-span="0.18">
        <rect className={styles.paper} x="336" y="236" width="150" height="58" rx="13" />
        <Bar x={384} y={253} w={84} h={9} tone="navy" />
        <Bar x={384} y={270} w={60} />
      </g>
      <Tick x={361} y={265} at={0.78} />
    </Canvas>
  )
}

/** The four things that are built, side by side. w of each: 262, h: 270. */
function AppPart() {
  return (
    <Page x={0} y={0} w={262} h={270}>
      <rect className={styles.violetSoft} x="14" y="34" width="54" height="222" rx="10" />
      {[46, 84, 122].map((y, i) => (
        <rect key={y} className={i === 1 ? styles.blue : styles.violet} x="28" y={y} width="26" height="26" rx="7" />
      ))}
      <rect className={styles.slot} x="82" y="34" width="166" height="64" rx="11" />
      <rect className={styles.slot} x="82" y="110" width="78" height="86" rx="11" />
      <rect className={styles.slot} x="170" y="110" width="78" height="86" rx="11" />
      <g data-build="move" data-x="-60" data-y="-26" data-at="0" data-span="0.35">
        <rect className={styles.violet} x="82" y="34" width="166" height="64" rx="11" />
        <Bar x={98} y={52} w={84} h={9} tone="white" />
        <Bar x={98} y={70} w={52} tone="tint" />
      </g>
      <g data-build="move" data-x="-50" data-y="30" data-at="0.15" data-span="0.35">
        <rect className={styles.blueSoft} x="82" y="110" width="78" height="86" rx="11" />
        <rect className={styles.blue} x="103" y="124" width="36" height="36" rx="10" />
        <Bar x={98} y={174} w={46} tone="blueTint" />
      </g>
      <g data-build="move" data-x="40" data-y="36" data-at="0.3" data-span="0.35">
        <rect className={styles.violetSoft} x="170" y="110" width="78" height="86" rx="11" />
        <rect className={styles.violet} x="191" y="124" width="36" height="36" rx="10" />
        <Bar x={186} y={174} w={46} />
      </g>
      <Bar x={82} y={210} w={166} tone="soft" />
      <Bar x={170} y={232} w={78} h={22} tone="violet" at={0.5} />
    </Page>
  )
}

function FlowPart() {
  const way = 'M131 78V112M131 158V182H66V204M131 182H196V204'
  return (
    <Page x={0} y={0} w={262} h={270}>
      <path className={styles.track} d={way} />
      {['M131 78V112', 'M131 158V182H66V204', 'M131 182H196V204'].map((d, i) => (
        <path key={d} className={styles.curveBlue} d={d} pathLength={1} data-build="draw" data-at={0.15 + i * 0.15} data-span="0.2" />
      ))}
      <Tile icon={Zap} x={131} y={56} at={0.05} size={44} blue />
      <rect className={styles.navy} x="108" y="112" width="46" height="46" rx="10" transform="rotate(45 131 135)" />
      <path className={styles.markTick} d="M122 135L129 142L141 128" />
      <Tile icon={FileText} x={66} y={228} at={0.5} size={48} />
      <Tile icon={ListChecks} x={196} y={228} at={0.58} size={48} />
    </Page>
  )
}

function ChatPart() {
  return (
    <>
      <rect className={styles.frame} x="38" y="0" width="186" height="270" rx="26" />
      <rect className={styles.white} x="48" y="10" width="166" height="250" rx="18" />
      <path className={styles.violet} d="M48 56V28A18 18 0 0 1 66 10H196A18 18 0 0 1 214 28V56Z" />
      <Bot className={styles.iconLight} x="62" y="20" size={26} strokeWidth={2.1} />
      <Bar x={98} y={29} w={70} h={9} tone="white" />
      {[
        { x: 60, y: 70, w: 112, own: false },
        { x: 92, y: 114, w: 110, own: true },
        { x: 60, y: 158, w: 126, own: false },
      ].map(({ x, y, w, own }, i) => (
        <g key={y} data-build="pop" data-at={0.1 + i * 0.2} data-span="0.2">
          <rect className={own ? styles.blue : styles.violetSoft} x={x} y={y} width={w} height="34" rx="12" />
          <Bar x={x + 14} y={y + 13} w={w - 34} h={8} tone={own ? 'white' : 'tint'} />
        </g>
      ))}
      <rect className={styles.violetSoft} x="60" y="216" width="142" height="30" rx="15" />
      <circle className={styles.violet} cx="187" cy="231" r="11" />
    </>
  )
}

function DashboardPart() {
  return (
    <Page x={0} y={0} w={262} h={270}>
      <rect className={styles.blueSoft} x="14" y="34" width="112" height="100" rx="11" />
      <circle className={styles.blueTint} cx="70" cy="84" r="34" />
      <path className={styles.violet} d="M70 84V50A34 34 0 0 1 99.400 101Z" data-build="pop" data-at="0.2" data-span="0.25" />
      <circle className={styles.white} cx="70" cy="84" r="15" />
      <rect className={styles.violetSoft} x="136" y="34" width="112" height="100" rx="11" />
      {[56, 76, 96, 114].map((y, i) => (
        <Bar key={y} x={150} y={y - 8} w={[82, 60, 74, 46][i] ?? 0} h={9} tone={i % 2 ? 'blue' : 'violet'} at={0.1 + i * 0.1} />
      ))}
      <rect className={styles.violetSoft} x="14" y="146" width="234" height="110" rx="11" />
      {[34, 50, 42, 66, 58, 82].map((h, i) => (
        <rect key={i} className={i % 2 ? styles.blue : styles.violet} x={32 + i * 35} y={246 - h} width="22" height={h} rx="5" data-build="grow" data-at={0.2 + i * 0.07} data-span="0.25" />
      ))}
    </Page>
  )
}

/** Apps, flows, chatbots and dashboards come together from ready parts. */
export function BuilderScene() {
  const parts = [AppPart, FlowPart, ChatPart, DashboardPart]
  return (
    <>
      <svg className={`${styles.drawing} ${styles.wideOnly}`} viewBox="0 0 1160 326" focusable="false">
        <path className={styles.dashes} d="M262 176H298M560 150H640M820 150H898" />
        {parts.map((Part, i) => (
          <g key={i} transform={`translate(${i * 299} ${i % 2 ? 12 : 36})`}>
            <Part />
          </g>
        ))}
        <Tile icon={AppWindow} x={256} y={40} at={0.6} size={44} />
        <Tile icon={Workflow} x={312} y={274} at={0.66} size={44} blue />
        <Tile icon={MessageCircle} x={826} y={48} at={0.72} size={44} blue />
        <Tick x={1146} y={22} at={0.8} />
      </svg>
      <svg className={`${styles.drawing} ${styles.tallOnly}`} viewBox="0 0 552 580" focusable="false">
        <path className={styles.dashes} d="M262 140H290M420 274V306M290 440H262M131 274V306" />
        {parts.map((Part, i) => (
          <g key={i} transform={`translate(${(i % 2) * 288 + 1} ${Math.floor(i / 2) * 300 + 4})`}>
            <Part />
          </g>
        ))}
        <Tile icon={AppWindow} x={262} y={40} at={0.6} size={52} />
        <Tile icon={Workflow} x={300} y={262} at={0.66} size={52} blue />
        <Tile icon={MessageCircle} x={236} y={548} at={0.72} size={52} blue />
        <Tick x={544} y={310} at={0.8} />
      </svg>
    </>
  )
}

/** A frame of rules: the roles on one side, the connectors on the other, and the shield in the middle. */
export function GovernScene() {
  const rows = [116, 226, 336]
  return (
    <Canvas w={600} h={452}>
      <path className={styles.backdrop} d="M16 232C8 92 136 14 306 16C478 18 592 108 584 244C576 370 454 440 292 438C130 436 24 364 16 232Z" />
      <path className={styles.dashes} d={rows.map(y => `M108 ${y}H492`).join('')} />

      <path className={styles.shieldEdge} d="M300 34C342 62 392 74 430 76V218C430 316 374 382 300 420C226 382 170 316 170 218V76C208 74 258 62 300 34Z" />
      <rect className={styles.white} x="206" y="112" width="188" height="196" rx="16" />
      {[130, 174, 218, 262].map((y, i) => (
        <g key={y}>
          <rect className={i % 2 ? styles.blueSoft : styles.violetSoft} x="218" y={y - 6} width="164" height="36" rx="10" />
          <g data-build="pop" data-at={0.1 + i * 0.12} data-span="0.14">
            <circle className={i % 2 ? styles.blueDark : styles.violet} cx="238" cy={y + 12} r="11" />
            <path className={styles.markTick} d={`M233.500 ${y + 12}L237 ${y + 15.5}L243 ${y + 8.5}`} />
          </g>
          <Bar x={260} y={y + 8} w={[104, 82, 96, 70][i] ?? 0} h={8} tone="navy" at={0.12 + i * 0.12} />
        </g>
      ))}
      <ShieldCheck className={styles.iconLight} x="278" y="326" size={44} strokeWidth={2} />

      {(['maya', 'sam', 'lena'] as const).map((who, i) => {
        const y = rows[i] ?? 0
        return (
          <g key={who}>
            <circle className={styles.white} cx="86" cy={y} r="47" />
            <Portrait id={`govern-${who}`} who={who} x={86} y={y} r={42} />
            <Tile icon={KeyRound} x={122} y={y + 28} at={0.2 + i * 0.12} size={34} blue={i === 1} />
          </g>
        )
      })}
      {rows.map((y, i) => (
        <g key={y}>
          <rect className={styles.paper} x="474" y={y - 37} width="92" height="74" rx="17" />
          <Tile icon={[Plug, Database, Cloud][i] ?? Plug} x={520} y={y} at={0.3 + i * 0.12} size={46} blue={i !== 1} />
          {i === 1 ? <Warning x={562} y={y - 32} at={0.62} /> : <Tick x={562} y={y - 32} at={0.55 + i * 0.1} />}
        </g>
      ))}
    </Canvas>
  )
}

/** Every step is in the log, and the use of the data can be seen at any time. */
export function AuditingScene() {
  return (
    <Canvas w={480} h={372}>
      <Page x={14} y={12} w={452} h={278}>
        <Bar x={20} y={36} w={104} h={10} tone="navy" />
        <Bar x={370} y={34} w={62} h={14} tone="blue" />
        {[62, 104, 146, 188].map((y, i) => (
          <g key={y}>
            <rect className={i % 2 ? styles.blueSoft : styles.violetSoft} x="20" y={y} width="252" height="34" rx="9" />
            <circle className={i === 2 ? styles.blueTint : styles.violetTint} cx="40" cy={y + 17} r="10" />
            <Bar x={60} y={y + 8} w={[96, 74, 108, 84][i] ?? 0} h={7} tone="navy" at={i * 0.1} />
            <Bar x={60} y={y + 20} w={[128, 110, 92, 118][i] ?? 0} h={6} at={0.05 + i * 0.1} />
            <Tick x={250} y={y + 17} at={0.15 + i * 0.12} />
          </g>
        ))}
        <rect className={styles.violetSoft} x="286" y="62" width="146" height="104" rx="12" />
        <path className={styles.gauge} d="M317 144A42 42 0 0 1 401 144" />
        <path className={styles.gaugeOn} d="M317 144A42 42 0 0 1 401 144" pathLength={1} data-build="draw" data-at="0.2" data-span="0.5" />
        <rect className={styles.blueSoft} x="286" y="176" width="146" height="82" rx="12" />
        {[26, 40, 34, 52, 46].map((h, i) => (
          <rect key={h} className={i % 2 ? styles.blue : styles.violet} x={302 + i * 25} y={248 - h} width="15" height={h} rx="4" data-build="grow" data-at={0.3 + i * 0.07} data-span="0.2" />
        ))}
      </Page>
      <rect className={styles.desk} x="8" y="354" width="464" height="12" rx="6" />
      <Somebody who="noah" x={108} y={242} scale={1} />
      <Tile icon={ScrollText} x={430} y={302} at={0.6} size={66} />
      <Tile icon={ShieldCheck} x={362} y={320} at={0.7} size={48} blue />
    </Canvas>
  )
}

const oldSystems: readonly LucideIcon[] = [ClipboardList, Bot, Workflow, Database]

/** The old systems, each on its own, 270 x 300. */
function OldPart() {
  return (
    <>
      {oldSystems.map((Icon, i) => {
        const y = i * 76
        return (
          <g key={i} transform={`translate(${i % 2 ? 26 : 0} ${y})`}>
            <rect className={styles.slot} width="226" height="64" rx="14" />
            <rect className={styles.white} x="10" y="10" width="44" height="44" rx="12" />
            <Icon className={styles.iconMuted} x="20" y="20" size={24} strokeWidth={2} />
            <Bar x={68} y={20} w={[96, 78, 110, 84][i] ?? 0} h={8} tone="tint" />
            <Bar x={68} y={37} w={[126, 112, 86, 120][i] ?? 0} h={7} tone="white" />
          </g>
        )
      })}
    </>
  )
}

/** The new platform, where everything has its place, 400 x 300. */
function NewPart() {
  const items: readonly LucideIcon[] = [ListChecks, Zap, Workflow, Database]
  return (
    <>
      <Page x={0} y={0} w={400} h={300}>
        <Bar x={20} y={38} w={110} h={11} tone="navy" />
        <Bar x={322} y={36} w={58} h={15} tone="blue" />
        {items.map((icon, i) => {
          const x = 20 + (i % 2) * 184
          const y = 66 + Math.floor(i / 2) * 110
          return (
            <g key={i}>
              <rect className={i % 3 ? styles.blueSoft : styles.violetSoft} x={x} y={y} width="176" height="100" rx="14" />
              <Tile icon={icon} x={x + 38} y={y + 38} at={0.45 + i * 0.1} size={48} blue={i % 3 !== 0} />
              <Bar x={x + 74} y={y + 24} w={74} h={9} tone="navy" />
              <Bar x={x + 74} y={y + 42} w={54} />
              <Bar x={x + 16} y={y + 78} w={144} h={8} tone="white" />
              <Bar x={x + 16} y={y + 78} w={144} h={8} tone={i % 3 ? 'blue' : 'violet'} at={0.5 + i * 0.1} />
              <Tick x={x + 160} y={y + 16} at={0.6 + i * 0.09} />
            </g>
          )
        })}
      </Page>
      <Tile icon={Cloud} x={396} y={10} at={0.7} size={60} blue />
    </>
  )
}

/** A box with data on its way. */
const Cargo = ({ x, y, dx, dy = 0, at, blue }: { x: number; y: number; dx: number; dy?: number; at: number; blue?: boolean }) => (
  <g data-build="move" data-x={dx} data-y={dy} data-at={at} data-span="0.4">
    <rect className={blue ? styles.blue : styles.violet} x={x - 17} y={y - 17} width="34" height="34" rx="9" />
    <path className={styles.curveLight} d={`M${x - 8} ${y - 4}H${x + 8}M${x - 8} ${y + 4}H${x + 4}`} />
  </g>
)

/** Everything from the old systems goes through one check and arrives in the new platform. */
export function MigrationScene() {
  return (
    <>
      <Migration />
      <Migration narrow />
    </>
  )
}

/** On phones the same parts stand closer together. */
function Migration({ narrow }: { narrow?: boolean }) {
  const middle = narrow ? 366 : 496
  const platform = narrow ? 468 : 740
  const ways = [40, 116, 192, 268].map((y, i) => {
    const from = i % 2 ? 254 : 228
    return narrow ? `M${from} ${y}C300 ${y} 262 160 302 160` : `M${from} ${y}C360 ${y} 350 160 430 160`
  })
  const out = `M${middle + 64} 160H${platform - 10}`
  return (
    <svg className={cx(styles.drawing, narrow ? styles.tallOnly : styles.wideOnly)} viewBox={narrow ? '0 0 884 326' : '0 0 1160 326'} focusable="false">
      <g transform="translate(2 12)">
        {ways.map((d, i) => (
          <g key={d}>
            <path className={styles.route} d={d} />
            <path className={i % 2 ? styles.curveBlue : styles.curve} d={d} pathLength={1} data-build="draw" data-at={i * 0.06} data-span="0.35" />
          </g>
        ))}
        <path className={styles.track} d={out} />
        <path className={styles.curve} d={out} pathLength={1} data-build="draw" data-at="0.35" data-span="0.25" />
        <OldPart />
        {/* The check in the middle */}
        <g transform={`translate(${middle - 496} 0)`}>
          <circle className={styles.white} cx="496" cy="160" r="86" />
          <circle className={styles.circuit} cx="496" cy="160" r="74" />
          <path className={styles.shieldEdge} d="M496 108C512 119 531 124 546 125V166C546 196 524 212 496 224C468 212 446 196 446 166V125C461 124 480 119 496 108Z" />
          <path className={styles.markTickLarge} d="M474 164L490 180L520 148" pathLength={1} data-build="draw" data-at="0.3" data-span="0.2" />
        </g>
        <Cargo x={narrow ? 280 : 322} y={76} dx={narrow ? -36 : -60} dy={-34} at={0.05} />
        <Cargo x={narrow ? 280 : 326} y={236} dx={narrow ? -36 : -60} dy={28} at={0.15} blue />
        {!narrow && <Cargo x={612} y={160} dx={-40} at={0.3} />}
        <Cargo x={narrow ? 452 : 668} y={160} dx={narrow ? -30 : -80} at={0.38} blue />
        <g transform={`translate(${platform} 0)`}>
          <NewPart />
        </g>
      </g>
    </svg>
  )
}

/** Four steps up to the platform that runs: the workshop, the use cases, the platform and the proof. */
export function RoadmapScene() {
  const steps = [
    { icon: Lightbulb, tone: 'blueTint' },
    { icon: ListChecks, tone: 'violetTint' },
    { icon: Layers, tone: 'blue' },
    { icon: FlaskConical, tone: 'violet' },
  ] as const
  const depth = 2.5
  const place = (i: number) => ({ y: 0.6 + (3 - i) * depth, h: 0.7 + i * 1.15 })
  return (
    <svg className={styles.drawing} viewBox="-304 -146 512 432" focusable="false">
      <Floor size={[6.6, 11.2]} />
      {/* From the back to the front, so the highest step first; they come from the lowest to the highest */}
      {[3, 2, 1, 0].map(i => {
        const step = steps[i]
        if (!step) return null
        const { y, h } = place(i)
        return (
          <Drop key={i} at={i * 0.17} from={-30}>
            <Block at={[0.6, y, 0]} size={[3.9, depth, h]} tone={step.tone} />
            <Flat at={[0.9, y + 0.3, h]} w={3.3} d={depth - 0.6} className={styles.white} />
          </Drop>
        )
      })}
      {/* The road beside the steps */}
      <path className={styles.line} d={toPath([[5.6, 11], [5.6, 0.8]])} pathLength={1} data-build="draw" data-at="0" data-span="0.75" />
      {[0, 1, 2, 3].map(i => {
        const { x, y } = toPixels([5.6, place(i).y + depth / 2])
        return <circle key={i} className={i % 2 ? styles.violet : styles.blueDark} cx={x} cy={y} r="8" stroke="#fff" strokeWidth="3" data-build="pop" data-at={0.1 + i * 0.18} data-span="0.12" />
      })}
      {steps.map(({ icon }, i) => {
        const { y, h } = place(i)
        return (
          <g key={i} transform={moveTo([2.55, y + depth / 2, h])}>
            <ellipse className={styles.ground} rx="26" ry="12" />
            <Tile icon={icon} x={0} y={-32} at={i * 0.17 + 0.1} size={56} blue={i % 2 === 0} />
          </g>
        )
      })}
      <g transform={moveTo([5.6, 0.8])}>
        <Tile icon={MapPinned} x={0} y={-20} at={0.8} size={44} blue />
      </g>
    </svg>
  )
}

/** The settings are switched on one by one, and the systems run. */
export function SwitchesScene() {
  return (
    <Canvas w={480} h={384}>
      <Page x={14} y={12} w={360} h={330}>
        <Bar x={20} y={38} w={116} h={11} tone="navy" />
        {[64, 126, 188, 250].map((y, i) => (
          <g key={y}>
            <rect className={i % 2 ? styles.blueSoft : styles.violetSoft} x="20" y={y} width="320" height="52" rx="12" />
            <rect className={i % 2 ? styles.blueTint : styles.violetTint} x="32" y={y + 11} width="30" height="30" rx="9" />
            <Bar x={76} y={y + 14} w={[112, 88, 124, 96][i] ?? 0} h={9} tone="navy" />
            <Bar x={76} y={y + 31} w={[150, 128, 104, 140][i] ?? 0} />
            <rect className={i % 2 ? styles.blueDark : styles.violet} x="276" y={y + 12} width="50" height="28" rx="14" />
            <g data-build="move" data-x="-22" data-at={0.1 + i * 0.17} data-span="0.16">
              <circle className={styles.white} cx="312" cy={y + 26} r="10" />
            </g>
          </g>
        ))}
      </Page>
      <g transform="translate(338 176)">
        <rect className={styles.frame} width="128" height="184" rx="16" />
        {[16, 60, 104].map((y, i) => (
          <g key={y}>
            <rect className={styles.toneNavy} x="14" y={y} width="100" height="34" rx="9" fill="#3b3e66" />
            <circle className={i === 1 ? styles.blue : styles.violetTint} cx="32" cy={y + 17} r="6" data-build="pop" data-at={0.3 + i * 0.15} data-span="0.12" />
            <Bar x={48} y={y + 13} w={[50, 38, 46][i] ?? 0} h={8} tone="tint" at={0.35 + i * 0.15} />
          </g>
        ))}
        <Bar x={44} y={158} w={40} h={8} tone="blue" />
      </g>
      <Tick x={466} y={180} at={0.82} />
    </Canvas>
  )
}
