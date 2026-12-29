import {
  ArrowUpRight,
  Award,
  Boxes,
  Flag,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Megaphone,
  Star,
  Target,
  UsersRound,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { Portrait } from '@/shared/components/ui/People'
import { drawingStyles as styles, Bar, Canvas, Page, ShopFront, Somebody, Tick, Tile } from '@/shared/components/ui/FlatDrawing'

// The drawings of the Multichannel Solutions page, in page order.

const Small = (props: { children: ReactNode }) => <Canvas w={300} h={150} {...props} />

/** A box on its way to a shop. */
const Parcel = ({ x, y, dx, dy, at, blue }: { x: number; y: number; dx: number; dy: number; at: number; blue?: boolean }) => (
  <g data-build="move" data-x={dx} data-y={dy} data-at={at} data-span="0.4">
    <rect className={blue ? styles.blue : styles.violet} x={x - 13} y={y - 13} width="26" height="26" rx="6" />
    <rect className={styles.white} x={x - 3} y={y - 13} width="6" height="11" />
  </g>
)

/** One stock in the middle that supplies every shop. */
export function StockScene() {
  const ways = [
    'M306 150C262 150 262 74 226 74H190',
    'M306 214C250 214 206 214 116 214',
    'M554 150C598 150 598 74 634 74H670',
    'M554 214C610 214 654 214 744 214',
  ]
  return (
    <Canvas w={860} h={286}>
      {ways.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" />
          <path className={i % 2 ? styles.curveBlue : styles.curve} d={d} pathLength={1} data-build="draw" data-at={i * 0.06} data-span="0.35" />
        </g>
      ))}
      <ShopFront x={84} y={14} scale={1.12} />
      <ShopFront x={6} y={150} scale={1.12} blue />
      <ShopFront x={653} y={14} scale={1.12} blue />
      <ShopFront x={731} y={150} scale={1.12} />

      {/* The stock */}
      <rect className={styles.frame} x="300" y="36" width="260" height="250" rx="16" />
      <path className={styles.violet} d="M300 78V52A16 16 0 0 1 316 36H544A16 16 0 0 1 560 52V78Z" />
      <Bar x={378} y={52} w={104} h={11} tone="white" />
      <rect className={styles.white} x="314" y="90" width="232" height="196" />
      {[0, 1, 2].map(row => (
        <g key={row}>
          {[0, 1, 2, 3, 4].map(i => {
            const h = [36, 44, 30, 40, 34][(i + row * 2) % 5] ?? 36
            return (
              <rect
                key={i}
                className={[styles.violet, styles.blueTint, styles.violetTint, styles.blue, styles.violetTint][(i + row) % 5]}
                x={326 + i * 43}
                y={148 + row * 62 - h}
                width="36"
                height={h}
                rx="5"
                data-build="pop"
                data-at={row * 0.12 + i * 0.05}
                data-span="0.14"
              />
            )
          })}
          <rect className={styles.navy} x="314" y={148 + row * 62} width="232" height="6" />
        </g>
      ))}
      <Tile icon={Boxes} x={430} y={34} at={0.4} size={62} blue />

      <Parcel x={246} y={98} dx={50} dy={50} at={0.2} />
      <Parcel x={206} y={214} dx={80} dy={0} at={0.3} blue />
      <Parcel x={614} y={98} dx={-50} dy={50} at={0.25} blue />
      <Parcel x={654} y={214} dx={-80} dy={0} at={0.35} />
      {[[206, 24], [128, 160], [776, 24], [854, 160]].map(([x = 0, y = 0], i) => (
        <Tick key={x} x={Math.min(x, 844)} y={y} at={0.6 + i * 0.07} />
      ))}
    </Canvas>
  )
}

/** People who help each other. */
export function NonProfitScene() {
  return (
    <Small>
      <path className={styles.dashes} d="M54 96H246" />
      <Portrait id="help-maya" who="maya" x={52} y={92} r={38} />
      <Portrait id="help-noah" who="noah" x={248} y={92} r={38} />
      <Tile icon={HeartHandshake} x={150} y={84} at={0.05} size={96} />
      <Tile icon={HandHeart} x={102} y={26} at={0.3} size={36} blue />
      <Tile icon={Star} x={202} y={26} at={0.42} size={34} blue />
    </Small>
  )
}

/** Everybody has a place in the team. */
export function WorkforceScene() {
  return (
    <Small>
      <path className={styles.connection} d="M150 48V86M60 104V86H240V104" />
      <Portrait id="staff-lena" who="lena" x={150} y={34} r={30} />
      <Portrait id="staff-sam" who="sam" x={60} y={112} r={28} />
      <Portrait id="staff-maya" who="maya" x={150} y={112} r={28} />
      <Portrait id="staff-noah" who="noah" x={240} y={112} r={28} />
      <Tile icon={UsersRound} x={222} y={38} at={0.2} size={46} blue />
      <Tile icon={Target} x={78} y={38} at={0.35} size={46} />
    </Small>
  )
}

/** What goes well, and what can go better. */
export function AppraisalScene() {
  return (
    <Small>
      <rect className={styles.paper} x="38" y="10" width="168" height="130" rx="13" />
      {[26, 64, 102].map((y, i) => (
        <g key={y}>
          <Bar x={54} y={y} w={[64, 78, 54][i] ?? 0} h={8} tone="navy" />
          <Bar x={54} y={y + 14} w={136} h={10} tone="soft" />
          <Bar x={54} y={y + 14} w={[112, 84, 126][i] ?? 0} h={10} tone={i === 1 ? 'blue' : 'violet'} at={0.05 + i * 0.15} />
        </g>
      ))}
      <Tile icon={Award} x={236} y={62} at={0.45} size={72} blue />
      <Tick x={240} y={118} at={0.65} />
    </Small>
  )
}

/** From one way of working over to the next. */
export function ChangeScene() {
  const way = 'M78 108C112 108 112 62 150 62S192 44 214 44'
  return (
    <Small>
      <rect className={styles.slot} x="18" y="84" width="66" height="52" rx="11" />
      <rect className={styles.violetTint} x="98" y="116" width="50" height="20" rx="6" />
      <rect className={styles.blueTint} x="154" y="96" width="50" height="40" rx="6" />
      <rect className={styles.violet} x="210" y="78" width="66" height="58" rx="11" />
      <path className={styles.track} d={way} />
      <path className={styles.curve} d={way} pathLength={1} data-build="draw" data-at="0" data-span="0.5" />
      <Portrait id="change-sam" who="sam" x={51} y={62} r={28} />
      <Tile icon={Flag} x={243} y={42} at={0.45} size={54} blue />
      <Tick x={243} y={108} at={0.65} />
    </Small>
  )
}

/** The message goes to the right people. */
export function StrategyScene() {
  return (
    <Small>
      <circle className={styles.violetTint} cx="208" cy="76" r="62" />
      <circle className={styles.white} cx="208" cy="76" r="48" />
      <circle className={styles.violet} cx="208" cy="76" r="34" />
      <circle className={styles.white} cx="208" cy="76" r="20" />
      <circle className={styles.blueDark} cx="208" cy="76" r="9" />
      <path className={styles.track} d="M96 92L200 77" />
      <path className={styles.curveBlue} d="M96 92L200 77" pathLength={1} data-build="draw" data-at="0.15" data-span="0.35" />
      <Tile icon={Megaphone} x={70} y={96} at={0} size={78} blue />
      <Tile icon={ArrowUpRight} x={262} y={28} at={0.5} size={42} />
    </Small>
  )
}

/** Somebody explains it at the board. */
export function TrainingScene() {
  return (
    <Small>
      <Page x={92} y={8} w={184} h={112}>
        <Bar x={14} y={32} w={70} h={9} tone="navy" />
        {[52, 68, 84].map((y, i) => (
          <g key={y}>
            <circle className={i === 1 ? styles.blue : styles.violet} cx="20" cy={y + 4} r="5" />
            <Bar x={34} y={y} w={[76, 60, 68][i] ?? 0} h={8} at={0.1 + i * 0.15} />
          </g>
        ))}
        <rect className={styles.violetSoft} x="122" y="32" width="48" height="66" rx="8" />
        {[20, 34, 48].map((h, i) => (
          <rect key={h} className={i === 1 ? styles.blue : styles.violet} x={128 + i * 13} y={92 - h} width="9" height={h} rx="3" data-build="grow" data-at={0.3 + i * 0.1} data-span="0.2" />
        ))}
      </Page>
      <svg x="8" y="0" width="120" height="142" viewBox="8 0 120 142">
        <Somebody who="lena" x={64} y={64} scale={0.74} />
      </svg>
      <rect className={styles.desk} x="8" y="136" width="284" height="8" rx="4" />
      <Tile icon={GraduationCap} x={262} y={112} at={0.55} size={50} blue />
    </Small>
  )
}
