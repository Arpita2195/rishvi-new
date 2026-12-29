import {
  Boxes,
  Eraser,
  Headset,
  Inbox,
  ListChecks,
  MessageCircle,
  PackageCheck,
  Palette,
  PenLine,
  Search,
  ShoppingCart,
  SpellCheck2,
  Table2,
  Tags,
  TicketPercent,
  Truck,
  Video,
  type LucideIcon,
} from 'lucide-react'
import { Portrait } from '@/shared/components/ui/People'
import { cx } from '@/shared/lib/cx'
import { drawingStyles as styles, Area, Bar, Canvas, Page, Product, ShopFront, Somebody, Tick, Tile } from '@/shared/components/ui/FlatDrawing'

// The drawings of the Virtual Services page, in page order.

/** From far away the assistant does the work of the shop. */
export function AssistantScene() {
  const ways = ['M300 142C250 110 226 108 196 122', 'M300 190H206', 'M300 238C256 268 232 268 200 258']
  const tasks: readonly { icon: LucideIcon; x: number; y: number }[] = [
    { icon: MessageCircle, x: 252, y: 110 },
    { icon: PackageCheck, x: 254, y: 190 },
    { icon: Boxes, x: 254, y: 266 },
  ]
  return (
    <Canvas w={600} h={440}>
      <path className={styles.backdrop} d="M16 226C8 88 136 14 306 16C478 18 592 106 584 238C576 360 454 428 292 426C130 424 24 356 16 226Z" />
      {/* The shop */}
      <ShopFront x={34} y={112} scale={1.62} />
      <ellipse className={styles.ground} cx="124" cy="264" rx="92" ry="8" />
      {/* The assistant on the screen */}
      <Page x={300} y={34} w={274} h={236}>
        <rect className={styles.blueSoft} x="12" y="32" width="250" height="192" rx="10" />
      </Page>
      <svg x="312" y="66" width="250" height="192" viewBox="312 66 250 192">
        <Somebody who="lena" x={437} y={164} scale={1.28} />
      </svg>
      {/* The headset */}
      <path d="M402 166C398 98 476 98 472 166" fill="none" stroke="#20223d" strokeWidth="8" strokeLinecap="round" />
      <rect className={styles.violet} x="393" y="154" width="16" height="34" rx="8" />
      <rect className={styles.violet} x="465" y="154" width="16" height="34" rx="8" />
      <path d="M401 186C402 206 416 212 428 210" fill="none" stroke="#20223d" strokeWidth="4" strokeLinecap="round" />

      {ways.map((d, i) => (
        <g key={d}>
          <path className={styles.track} d={d} />
          <path className={i === 1 ? styles.curveBlue : styles.curve} d={d} pathLength={1} data-build="draw" data-at={i * 0.12} data-span="0.25" />
        </g>
      ))}
      {tasks.map(({ icon, x, y }, i) => (
        <Tile key={y} icon={icon} x={x} y={y} at={0.1 + i * 0.12} size={50} blue={i === 1} />
      ))}

      {/* What is done */}
      <rect className={styles.paper} x="82" y="296" width="436" height="100" rx="18" />
      {[ShoppingCart, Tags, Truck].map((icon, i) => {
        const x = 122 + i * 142
        return (
          <g key={x}>
            <Tile icon={icon} x={x} y={346} at={0.4 + i * 0.1} size={46} blue={i === 1} />
            <Bar x={x + 32} y={330} w={62} h={9} tone="navy" />
            <Bar x={x + 32} y={348} w={74} at={0.45 + i * 0.1} />
            <Bar x={x + 32} y={362} w={46} at={0.5 + i * 0.1} />
            <Tick x={x + 20} y={326} at={0.6 + i * 0.1} />
          </g>
        )
      })}
    </Canvas>
  )
}

/** The repeated work of the day is ticked off, by day and by night. */
export function RoutineScene() {
  return (
    <Canvas w={480} h={384}>
      <Page x={14} y={12} w={452} h={270}>
        <Bar x={20} y={38} w={112} h={11} tone="navy" />
        <Bar x={360} y={36} w={72} h={16} tone="violet" />
        {[64, 114, 164, 214].map((y, i) => (
          <g key={y}>
            <rect className={i % 2 ? styles.blueSoft : styles.violetSoft} x="20" y={y} width="412" height="42" rx="10" />
            <Product x={28} y={y + 4} w={36} h={34} blue={i % 2 === 0} />
            <Bar x={78} y={y + 10} w={[96, 74, 108, 86][i] ?? 0} h={8} tone="navy" />
            <Bar x={78} y={y + 25} w={[62, 84, 56, 70][i] ?? 0} />
            <Bar x={220} y={y + 16} w={104} h={10} tone="white" />
            <Bar x={220} y={y + 16} w={[92, 64, 104, 78][i] ?? 0} h={10} tone={i % 2 ? 'blue' : 'violet'} at={0.05 + i * 0.12} />
            <Tick x={408} y={y + 21} at={0.18 + i * 0.13} />
          </g>
        ))}
      </Page>
      <rect className={styles.desk} x="8" y="364" width="464" height="12" rx="6" />
      <Somebody who="maya" x={120} y={262} scale={0.92} />
      {/* A clock around the clock */}
      <circle className={styles.frame} cx="392" cy="304" r="52" />
      <circle className={styles.white} cx="392" cy="304" r="42" />
      <path className={styles.violetTint} d="M392 262A42 42 0 0 1 392 346Z" />
      {[0, 90, 180, 270].map(angle => (
        <rect key={angle} className={styles.navy} x="390" y="266" width="4" height="9" rx="2" transform={`rotate(${angle} 392 304)`} />
      ))}
      <path className={styles.connection} d="M392 304V278M392 304L410 314" strokeLinecap="round" />
      <circle className={styles.violet} cx="392" cy="304" r="5" />
      <Tile icon={Table2} x={246} y={324} at={0.6} size={58} blue />
      <Tile icon={Truck} x={314} y={330} at={0.7} size={44} />
    </Canvas>
  )
}

/** Ten jobs around one client, in the order of the text: five on the left, five on the right. */
const jobs: readonly LucideIcon[] = [Headset, PackageCheck, ShoppingCart, Tags, Eraser, TicketPercent, SpellCheck2, Search, Inbox, Palette]

/** `row` is the distance from one job to the next. */
function RemoteTeam({ className, id, row }: { className?: string; id: string; row: number }) {
  const high = row - 14
  const height = row * 5 + 14
  const middle = height / 2
  const place = (i: number) => ({ x: i < 5 ? 8 : 352, y: 14 + (i % 5) * row })
  return (
    <svg className={cx(styles.drawing, className)} viewBox={`0 0 480 ${height}`} focusable="false">
      <ellipse className={styles.backdrop} cx="240" cy={middle} rx="200" ry={middle - 14} />
      {jobs.map((_, i) => {
        const { x, y } = place(i)
        const start = i < 5 ? x + 120 : x
        const line = y + high / 2
        return <path key={i} className={styles.dashes} d={`M${start} ${line}Q240 ${line} 240 ${middle}`} />
      })}

      {/* The client and the shop */}
      <circle className={styles.white} cx="240" cy={middle} r="88" />
      <circle className={styles.circuit} cx="240" cy={middle} r="80" />
      <Portrait id={`${id}-client`} who="sam" x={240} y={middle - 20} r={52} />
      <ShopFront x={201} y={middle + 10} scale={0.7} />

      {/* The team far away */}
      <circle className={styles.white} cx="240" cy={row * 0.72} r="49" />
      <Portrait id={`${id}-lena`} who="lena" x={240} y={row * 0.72} r={44} />
      <Tile icon={Headset} x={274} y={row * 0.72 + 32} at={0} size={34} blue />
      <circle className={styles.white} cx="240" cy={height - row * 0.72} r="49" />
      <Portrait id={`${id}-noah`} who="noah" x={240} y={height - row * 0.72} r={44} />
      <Tile icon={Video} x={274} y={height - row * 0.72 + 32} at={0} size={34} />

      {jobs.map((icon, i) => {
        const { x, y } = place(i)
        const blue = i % 2 === 1
        const foot = y + high
        return (
          <Area key={i} point={i} x={x} y={y} w={120} h={high} solid>
            <rect className={styles.paper} x={x + 4} y={y + 4} width="112" height={high - 8} rx="12" />
            <Tile icon={icon} x={x + 36} y={y + 36} at={i + 0.15} size={44} blue={blue} />
            <Bar x={x + 66} y={y + 24} w={40} h={8} tone="navy" />
            <Bar x={x + 66} y={y + 40} w={28} />
            {row > 120 && (
              <>
                <Bar x={x + 14} y={y + 72} w={92} h={8} tone={blue ? 'blueTint' : 'tint'} />
                <Bar x={x + 14} y={y + 88} w={62} h={8} tone="soft" />
              </>
            )}
            <Bar x={x + 14} y={foot - 30} w={92} tone="soft" />
            <Bar x={x + 14} y={foot - 30} w={[78, 60, 70, 84, 56, 66, 80, 72, 58, 76][i] ?? 60} tone={blue ? 'blue' : 'violet'} at={i + 0.3} />
          </Area>
        )
      })}
    </svg>
  )
}

/** Taller beside the two lists, more compact above them. */
export function RemoteTeamScene() {
  return (
    <>
      <RemoteTeam className={styles.besideOnly} id="team" row={172} />
      <RemoteTeam className={styles.aboveOnly} id="team-small" row={104} />
    </>
  )
}

/** The owner hands over the list and has time for the business. */
export function DelegationScene() {
  return (
    <Canvas w={600} h={560}>
      <path className={styles.backdrop} d="M16 288C8 112 136 14 306 16C478 18 592 130 584 300C576 462 454 548 292 546C130 544 24 452 16 288Z" />
      <Page x={50} y={34} w={500} h={336}>
        <rect className={styles.violetSoft} x="14" y="34" width="230" height="286" rx="12" />
        <rect className={styles.blueSoft} x="256" y="34" width="230" height="286" rx="12" />
      </Page>
      <svg x="64" y="68" width="230" height="286" viewBox="64 68 230 286">
        <Somebody who="noah" x={179} y={216} scale={1.52} />
      </svg>
      <svg x="306" y="68" width="230" height="286" viewBox="306 68 230 286">
        <Somebody who="maya" x={421} y={216} scale={1.52} />
      </svg>
      <Tile icon={Video} x={300} y={342} at={0} size={52} />

      <path className={styles.track} d="M170 458H430" />
      <path className={styles.curve} d="M170 458H430" pathLength={1} data-build="draw" data-at="0.1" data-span="0.5" />
      <rect className={styles.paper} x="58" y="406" width="142" height="104" rx="15" />
      {[424, 452, 480].map((y, i) => (
        <g key={y}>
          <rect className={styles.violetTint} x="74" y={y} width="16" height="16" rx="5" />
          <Bar x={102} y={y + 4} w={[78, 62, 70][i] ?? 0} h={8} tone="soft" />
        </g>
      ))}
      {[ListChecks, PenLine, Boxes].map((icon, i) => (
        <g key={i} data-build="move" data-x="-60" data-at={0.12 + i * 0.1} data-span="0.35">
          <Tile icon={icon} x={244 + i * 56} y={458} at={0} size={44} blue={i === 1} />
        </g>
      ))}
      <rect className={styles.paper} x="400" y="406" width="142" height="104" rx="15" />
      {[424, 452, 480].map((y, i) => (
        <g key={y}>
          <Tick x={424} y={y + 8} at={0.45 + i * 0.13} />
          <Bar x={446} y={y + 4} w={[78, 62, 70][i] ?? 0} h={8} tone="navy" at={0.45 + i * 0.13} />
        </g>
      ))}
    </Canvas>
  )
}
