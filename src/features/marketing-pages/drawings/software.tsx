import {
  Activity,
  Bug,
  Code2,
  Eye,
  Flag,
  Frame,
  HardDrive,
  Lightbulb,
  MessagesSquare,
  MousePointer2,
  Palette,
  PenLine,
  PenTool,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Smile,
  Users,
  Wifi,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { Portrait } from '@/shared/components/ui/People'
import { drawingStyles as styles, Bar, Canvas, Page, Product, Somebody, Tick, Tile } from '@/shared/components/ui/FlatDrawing'

// The drawings of the Software Development page, in page order.

const Small = (props: { children: ReactNode }) => <Canvas w={300} h={150} {...props} />
const Medium = (props: { children: ReactNode }) => <Canvas w={420} h={190} {...props} />

/** One web app on a computer, a tablet, a phone and a watch. */
export function WebAppsScene() {
  return (
    <Canvas w={560} h={424}>
      <path className={styles.backdrop} d="M18 218C10 88 124 14 288 16C452 18 550 104 544 228C538 346 432 410 272 408C114 406 26 340 18 218Z" />
      {/* The computer */}
      <rect className={styles.frame} x="92" y="30" width="370" height="240" rx="16" />
      <rect className={styles.white} x="104" y="42" width="346" height="216" rx="8" />
      <rect className={styles.violet} x="118" y="56" width="318" height="70" rx="10" />
      <Bar x={136} y={74} w={118} h={12} tone="white" />
      <Bar x={136} y={96} w={78} h={8} tone="tint" />
      <Bar x={360} y={78} w={58} h={24} tone="white" />
      {[118, 200, 282, 364].map((x, i) => (
        <Product key={x} x={x} y={140} w={72} h={76} blue={i % 2 === 1} at={0.05 + i * 0.05} />
      ))}
      <Bar x={118} y={232} w={180} h={8} tone="soft" />
      <path className={styles.navy} d="M244 270H310L320 306H234Z" />
      <rect className={styles.navy} x="206" y="302" width="142" height="12" rx="6" />
      {/* The tablet */}
      <g data-build="move" data-x="-40" data-at="0.15" data-span="0.35">
        <rect className={styles.frame} x="30" y="176" width="150" height="198" rx="16" />
        <rect className={styles.white} x="40" y="186" width="130" height="178" rx="9" />
        <Bar x={50} y={198} w={110} h={34} tone="violet" />
        {[0, 1, 2, 3].map(i => (
          <Product key={i} x={50 + (i % 2) * 58} y={242 + Math.floor(i / 2) * 58} w={52} h={50} blue={i === 1 || i === 2} />
        ))}
      </g>
      {/* The phone */}
      <g data-build="move" data-x="40" data-at="0.28" data-span="0.35">
        <rect className={styles.frame} x="388" y="196" width="96" height="184" rx="18" />
        <rect className={styles.white} x="396" y="204" width="80" height="168" rx="11" />
        <Bar x={404} y={216} w={64} h={30} tone="violet" />
        <Product x={404} y={254} w={64} h={52} blue />
        <Bar x={404} y={316} w={64} />
        <Bar x={404} y={332} w={64} h={26} tone="blue" />
      </g>
      {/* The watch */}
      <g data-build="move" data-x="40" data-at="0.4" data-span="0.35">
        <path className={styles.violetTint} d="M504 258H536L532 290H508ZM504 382H536L532 350H508Z" />
        <rect className={styles.frame} x="492" y="286" width="56" height="68" rx="16" />
        <rect className={styles.white} x="499" y="293" width="42" height="54" rx="10" />
        <Bar x={505} y={301} w={30} h={14} tone="violet" />
        <Bar x={505} y={322} w={30} />
        <Bar x={505} y={334} w={20} tone="blueTint" />
      </g>
      <Tile icon={Wifi} x={468} y={48} at={0.6} size={60} blue />
      <Tick x={176} y={182} at={0.68} />
      <Tick x={480} y={202} at={0.76} />
    </Canvas>
  )
}

/** Text that somebody writes with care. */
export function ContentScene() {
  return (
    <Small>
      <Page x={46} y={12} w={208} h={126}>
        <rect className={styles.violetSoft} x="14" y="32" width="66" height="80" rx="9" />
        <circle className={styles.violetTint} cx="36" cy="56" r="9" />
        <path className={styles.violet} d="M14 104L38 78L52 92L62 82L80 100V103A9 9 0 0 1 71 112H23A9 9 0 0 1 14 104Z" />
        <Bar x={92} y={34} w={88} h={10} tone="navy" at={0} />
        {[54, 68, 82, 96].map((y, i) => (
          <Bar key={y} x={92} y={y} w={[98, 86, 100, 58][i] ?? 0} at={0.12 + i * 0.14} />
        ))}
      </Page>
      <Tile icon={PenLine} x={250} y={112} at={0.6} size={50} blue />
    </Small>
  )
}

/** A sketch with clickable areas becomes a screen. */
export function PrototypeScene() {
  return (
    <Small>
      <rect className={styles.slot} x="44" y="10" width="82" height="130" rx="14" />
      <rect className={styles.outline} x="56" y="26" width="58" height="30" rx="6" />
      <path className={styles.outline} d="M56 26L114 56M114 26L56 56" />
      <path className={styles.outline} d="M56 72H114M56 86H100" />
      <rect className={styles.outline} x="56" y="104" width="58" height="20" rx="6" />
      <path className={styles.track} d="M136 76H172" />
      <path className={styles.curve} d="M136 76H172" pathLength={1} data-build="draw" data-at="0.1" data-span="0.25" />
      <g data-build="pop" data-at="0.25" data-span="0.25">
        <rect className={styles.frame} x="182" y="6" width="88" height="138" rx="16" />
        <rect className={styles.white} x="189" y="13" width="74" height="124" rx="10" />
        <rect className={styles.blue} x="197" y="26" width="58" height="30" rx="6" />
        <Bar x={197} y={69} w={58} />
        <Bar x={197} y={83} w={44} />
        <Bar x={197} y={104} w={58} h={20} tone="violet" />
      </g>
      <g data-build="move" data-x="22" data-y="14" data-at="0.5" data-span="0.25">
        <MousePointer2 className={styles.pointer} x="236" y="110" size={26} strokeWidth={1.6} />
      </g>
    </Small>
  )
}

/** Shapes and colours of a brand. */
export function GraphicsScene() {
  return (
    <Small>
      <rect className={styles.paper} x="34" y="14" width="170" height="122" rx="13" />
      <circle className={styles.violet} cx="94" cy="66" r="32" data-build="pop" data-at="0" data-span="0.25" />
      <rect className={styles.blueTint} x="104" y="54" width="60" height="60" rx="12" data-build="pop" data-at="0.12" data-span="0.25" />
      <path className={styles.blueDark} d="M58 116L84 74L110 116Z" data-build="pop" data-at="0.24" data-span="0.25" />
      {(['violet', 'violetTint', 'blue', 'blueTint', 'navy'] as const).map((colour, i) => (
        <rect key={colour} className={styles[colour]} x="216" y={16 + i * 24} width="46" height="20" rx="6" data-build="fill" data-at={0.2 + i * 0.08} data-span="0.15" />
      ))}
      <Tile icon={PenTool} x={194} y={28} at={0.55} size={46} />
    </Small>
  )
}

/** Code that runs. */
export function CodingScene() {
  return (
    <Small>
      <rect className={styles.frame} x="36" y="10" width="190" height="130" rx="13" />
      {[52, 63, 74].map(x => (
        <circle key={x} className={styles.dot} cx={x} cy="25" r="3.500" />
      ))}
      {[44, 61, 78, 95, 112].map((y, i) => (
        <g key={y}>
          <circle className={styles.violet} cx="54" cy={y + 4} r="3.500" />
          <Bar x={[68, 82, 82, 96, 68][i] ?? 68} y={y} w={[66, 96, 60, 78, 44][i] ?? 0} h={8} tone={i % 2 ? 'blueTint' : 'tint'} at={i * 0.12} />
        </g>
      ))}
      <Tile icon={Code2} x={236} y={98} at={0.5} size={66} blue />
      <Tick x={266} y={68} at={0.72} />
    </Small>
  )
}

/** Safe and quick servers. */
export function HostingScene() {
  return (
    <Small>
      {[14, 57, 100].map((y, i) => (
        <g key={y}>
          <rect className={styles.frame} x="40" y={y} width="164" height="37" rx="10" />
          {[62, 80, 98].map((x, dot) => (
            <circle key={x} className={dot === i ? styles.blue : styles.violetTint} cx={x} cy={y + 18.5} r="5.500" data-build="pop" data-at={i * 0.12 + dot * 0.06} data-span="0.12" />
          ))}
          <Bar x={120} y={y + 15} w={68} h={7} tone="tint" at={0.1 + i * 0.12} />
        </g>
      ))}
      <path className={styles.connection} d="M204 76H224" />
      <Tile icon={ShieldCheck} x={248} y={76} at={0.45} size={66} />
      <Tile icon={HardDrive} x={248} y={128} at={0.6} size={34} blue />
    </Small>
  )
}

/** The way from the idea to software that is looked after, in five stages. */
export function PhasesScene() {
  const way = 'M78 338C190 338 214 338 214 268S96 232 96 178S180 120 262 120S360 176 360 226S452 262 470 188S446 92 400 74'
  return (
    <Canvas w={560} h={424}>
      <path className={styles.backdrop} d="M18 218C10 88 124 14 288 16C452 18 550 104 544 228C538 346 432 410 272 408C114 406 26 340 18 218Z" />
      <path d={way} fill="none" stroke="#fff" strokeWidth="30" strokeLinecap="round" />
      <path className={styles.dashes} d={way} />
      <path className={styles.curve} d={way} pathLength={1} data-build="draw" data-at="0" data-span="0.75" />
      <Tile icon={Lightbulb} x={78} y={338} at={0} size={70} blue />
      <Tile icon={PenTool} x={104} y={192} at={0.2} size={70} />
      <Tile icon={Users} x={262} y={120} at={0.36} size={70} blue />
      <Tile icon={Code2} x={360} y={228} at={0.5} size={70} />
      <Tile icon={Activity} x={466} y={182} at={0.62} size={70} blue />
      <Tile icon={Rocket} x={398} y={66} at={0.75} size={78} />
      <Tick x={438} y={32} at={0.85} />
      {/* What is ready at the end of the way */}
      <Page x={280} y={284} w={204} h={112}>
        <Bar x={14} y={34} w={176} h={26} tone="violet" at={0.5} />
        {[14, 76, 138].map((x, i) => (
          <rect key={x} className={i === 1 ? styles.blueTint : styles.violetSoft} x={x} y="68" width="52" height="32" rx="7" data-build="pop" data-at={0.6 + i * 0.08} data-span="0.14" />
        ))}
      </Page>
      <Tick x={484} y={288} at={0.86} />
    </Canvas>
  )
}

/** On the left the page is still a sketch, on the right it has its colours. */
export function UxStudioScene() {
  return (
    <Canvas w={560} h={424}>
      <path className={styles.backdrop} d="M18 218C10 88 124 14 288 16C452 18 550 104 544 228C538 346 432 410 272 408C114 406 26 340 18 218Z" />
      <Page x={70} y={30} w={420} h={270}>
        {/* The sketch */}
        <rect className={styles.outline} x="20" y="38" width="184" height="76" rx="9" />
        <path className={styles.outline} d="M20 38L204 114M204 38L20 114" />
        {[20, 86, 152].map(x => (
          <rect key={x} className={styles.outline} x={x} y="128" width="52" height="52" rx="8" />
        ))}
        <path className={styles.outline} d="M20 200H180M20 216H140" />
        {/* The design */}
        <rect className={styles.violet} x="216" y="38" width="184" height="76" rx="9" data-build="fill" data-at="0.1" data-span="0.3" />
        <Bar x={234} y={58} w={92} h={10} tone="white" at={0.3} />
        <Bar x={234} y={78} w={60} h={8} tone="tint" at={0.35} />
        {[216, 282, 348].map((x, i) => (
          <Product key={x} x={x} y={128} w={52} h={52} blue={i === 1} at={0.4 + i * 0.08} />
        ))}
        <Bar x={216} y={198} w={160} h={8} at={0.5} />
        <Bar x={216} y={214} w={120} h={8} at={0.55} />
        <path className={styles.plotLine} d="M210 30V256" />
        <rect className={styles.chosen} x="209" y="31" width="198" height="90" rx="12" data-build="pop" data-at="0.55" data-span="0.16" />
      </Page>
      <rect className={styles.paper} x="36" y="62" width="58" height="182" rx="16" />
      {[Frame, PenTool, Palette, Eye].map((icon, i) => (
        <Tile key={i} icon={icon} x={65} y={92 + i * 41} at={i * 0.08} size={33} blue={i % 2 === 1} />
      ))}
      <Somebody who="maya" x={176} y={262} scale={1.12} />
      <rect className={styles.desk} x="18" y="384" width="524" height="14" rx="7" />
      <path className={styles.frame} d="M242 384L252 328A9 9 0 0 1 261 320H355A9 9 0 0 1 364 328L356 384Z" />
      <circle className={styles.violetTint} cx="306" cy="353" r="8" />
      <Tile icon={Smile} x={462} y={300} at={0.7} size={70} blue />
      <g data-build="move" data-x="34" data-y="26" data-at="0.45" data-span="0.3">
        <MousePointer2 className={styles.pointer} x="462" y="134" size={34} strokeWidth={1.6} />
      </g>
    </Canvas>
  )
}

/** Both sides talk about what is needed. */
export function ClientTalkScene() {
  return (
    <Medium>
      <Portrait id="software-sam" who="sam" x={78} y={104} r={66} />
      <Portrait id="software-lena" who="lena" x={342} y={104} r={66} />
      <g data-build="pop" data-at="0.05" data-span="0.2">
        <path className={styles.paper} d="M154 24H264A12 12 0 0 1 276 36V66A12 12 0 0 1 264 78H168L152 90V36A12 12 0 0 1 154 24Z" />
        <Bar x={170} y={41} w={82} h={8} tone="navy" />
        <Bar x={170} y={57} w={56} />
      </g>
      <g data-build="pop" data-at="0.35" data-span="0.2">
        <path className={styles.violet} d="M156 104H254A12 12 0 0 1 268 116V166L252 156H156A12 12 0 0 1 144 144V116A12 12 0 0 1 156 104Z" />
        <Bar x={162} y={120} w={84} h={8} tone="white" />
        <Bar x={162} y={136} w={56} />
      </g>
      <Tile icon={MessagesSquare} x={284} y={30} at={0.55} size={44} blue />
    </Medium>
  )
}

/** The page is looked at closely, and what disturbs is found. */
export function UxCheckScene() {
  return (
    <Medium>
      <Page x={60} y={12} w={268} h={166}>
        <rect className={styles.blue} x="16" y="34" width="236" height="44" rx="9" />
        <Bar x={32} y={48} w={92} h={9} tone="white" />
        {[16, 98, 180].map((x, i) => (
          <Product key={x} x={x} y={88} w={72} h={64} blue={i !== 1} at={0.05 + i * 0.08} />
        ))}
      </Page>
      <path className={styles.handle} d="M322 142L352 174" />
      <circle className={styles.lens} cx="292" cy="108" r="42" />
      <Bug className={styles.icon} x="272" y="88" size={40} strokeWidth={2} />
      <Tile icon={Smile} x={64} y={148} at={0.45} size={56} />
      <Tick x={330} y={64} at={0.65} />
    </Medium>
  )
}

/** One design for the laptop, the tablet and the phone. */
export function DesignToolScene() {
  return (
    <Medium>
      <rect className={styles.frame} x="62" y="16" width="212" height="136" rx="11" />
      <rect className={styles.white} x="70" y="24" width="196" height="120" rx="5" />
      <path className={styles.navy} d="M40 152H296V158A12 12 0 0 1 284 170H52A12 12 0 0 1 40 158Z" />
      <rect className={styles.violet} x="80" y="34" width="176" height="40" rx="7" />
      {[80, 142, 204].map((x, i) => (
        <Product key={x} x={x} y={84} w={52} h={50} blue={i === 1} at={0.05 + i * 0.08} />
      ))}
      <g data-build="move" data-x="34" data-at="0.15" data-span="0.35">
        <rect className={styles.frame} x="250" y="56" width="86" height="118" rx="12" />
        <rect className={styles.white} x="257" y="63" width="72" height="104" rx="7" />
        <Bar x={264} y={72} w={58} h={24} tone="violet" />
        <Product x={264} y={104} w={26} h={30} />
        <Product x={296} y={104} w={26} h={30} blue />
        <Bar x={264} y={146} w={44} />
      </g>
      <g data-build="move" data-x="34" data-at="0.3" data-span="0.35">
        <rect className={styles.frame} x="346" y="82" width="52" height="94" rx="12" />
        <rect className={styles.white} x="351" y="87" width="42" height="84" rx="8" />
        <Bar x={357} y={95} w={30} h={18} tone="violet" />
        <Bar x={357} y={121} w={30} tone="blueTint" />
        <Bar x={357} y={148} w={30} h={14} tone="blue" />
      </g>
      <Tile icon={PenTool} x={62} y={26} at={0.55} size={48} blue />
    </Medium>
  )
}

/** The goal of the client is reached. */
export function GoalsScene() {
  const way = 'M40 160C96 160 96 118 150 118S204 78 262 78'
  return (
    <Medium>
      <path className={styles.track} d={way} />
      <path className={styles.curveBlue} d={way} pathLength={1} data-build="draw" data-at="0" data-span="0.5" />
      {[[60, 156], [150, 118], [232, 81]].map(([x = 0, y = 0], i) => (
        <Tick key={x} x={x} y={y} at={0.05 + i * 0.18} />
      ))}
      <circle className={styles.violetTint} cx="318" cy="98" r="74" />
      <circle className={styles.white} cx="318" cy="98" r="58" />
      <circle className={styles.violet} cx="318" cy="98" r="42" />
      <circle className={styles.white} cx="318" cy="98" r="26" />
      <circle className={styles.blueDark} cx="318" cy="98" r="12" />
      <g data-build="move" data-x="-60" data-y="24" data-at="0.4" data-span="0.3">
        <path className={styles.connection} d="M262 122L316 99" />
        <path className={styles.navy} d="M262 114L246 122L254 134L270 127Z" />
      </g>
      <Portrait id="software-goal" who="noah" x={104} y={62} r={48} />
      <Tile icon={Flag} x={380} y={36} at={0.7} size={48} blue />
    </Medium>
  )
}

/** A new website takes shape. */
export function WebDesignScene() {
  return (
    <Medium>
      <Page x={74} y={10} w={272} h={170}>
        <rect className={styles.slot} x="16" y="34" width="150" height="66" rx="9" />
        <g data-build="move" data-x="-44" data-y="-22" data-at="0" data-span="0.35">
          <rect className={styles.violet} x="16" y="34" width="150" height="66" rx="9" />
          <Bar x={30} y={52} w={76} h={9} tone="white" />
          <Bar x={30} y={70} w={48} />
        </g>
        <g data-build="move" data-x="50" data-y="-18" data-at="0.15" data-span="0.35">
          <rect className={styles.blueTint} x="176" y="34" width="80" height="66" rx="9" />
          <circle className={styles.white} cx="200" cy="56" r="8" />
          <path className={styles.blue} d="M176 92L204 66L222 82L234 72L256 90V91A9 9 0 0 1 247 100H185A9 9 0 0 1 176 92Z" />
        </g>
        {[16, 98, 180].map((x, i) => (
          <Product key={x} x={x} y={108} w={76} h={50} blue={i === 1} at={0.35 + i * 0.1} />
        ))}
      </Page>
      <Tile icon={Palette} x={350} y={48} at={0.55} size={54} blue />
      <Tile icon={PenTool} x={72} y={140} at={0.65} size={54} />
    </Medium>
  )
}

/** The old website becomes a new one. */
export function RedesignScene() {
  return (
    <Medium>
      <g transform="translate(24 34)">
        <rect className={styles.slot} width="150" height="122" rx="11" />
        <Bar x={14} y={14} w={122} h={18} tone="white" />
        {[42, 56, 70, 84, 98].map((y, i) => (
          <Bar key={y} x={14} y={y} w={[122, 110, 122, 96, 70][i] ?? 0} tone="white" />
        ))}
      </g>
      <path className={styles.track} d="M174 95H226" />
      <path className={styles.curve} d="M174 95H226" pathLength={1} data-build="draw" data-at="0.05" data-span="0.3" />
      <Page x={226} y={10} w={176} h={170}>
        <rect className={styles.violet} x="12" y="32" width="152" height="54" rx="9" data-build="fill" data-at="0.2" data-span="0.25" />
        <Bar x={26} y={48} w={70} h={9} tone="white" />
        <Bar x={26} y={64} w={44} />
        {[12, 66, 120].map((x, i) => (
          <Product key={x} x={x} y={96} w={44} h={48} blue={i === 1} at={0.35 + i * 0.08} />
        ))}
        <Bar x={12} y={152} w={92} />
      </Page>
      <Tile icon={RefreshCw} x={200} y={95} at={0.2} size={50} blue />
      <Tick x={400} y={16} at={0.7} />
    </Medium>
  )
}
