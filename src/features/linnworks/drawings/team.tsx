import { BadgeCheck, Boxes, ChartColumn, CheckCheck, Link2, MessageSquareText, Plug, Rocket, ShieldCheck, Sparkles, Truck, Workflow, type LucideIcon } from 'lucide-react'
import { Bar, drawingStyles as flat, Page, Tick, Tile } from '@/shared/components/ui/FlatDrawing'
import type { people } from '@/shared/components/ui/People'
import { AtDesk, Desk, Flow, Laptop, Pop, Scene, Words } from './parts'

type Name = keyof typeof people

/** What the team talks about on each page, and who is there. A photo of the real team can take the place of this drawing. */
const meetings = {
  hai: { who: ['sam', 'lena', 'noah'], icons: [MessageSquareText, Sparkles, ChartColumn], line: 'Ask' },
  agent: { who: ['maya', 'noah', 'sam'], icons: [Sparkles, CheckCheck, Rocket], line: 'Approve' },
  mcp: { who: ['noah', 'maya', 'lena'], icons: [Plug, ShieldCheck, Boxes], line: 'Connect' },
  optimisation: { who: ['lena', 'sam', 'maya'], icons: [ChartColumn, Workflow, BadgeCheck], line: 'Improve' },
  automation: { who: ['sam', 'maya', 'noah'], icons: [Workflow, Boxes, Truck], line: 'Automate' },
  api: { who: ['maya', 'lena', 'sam'], icons: [Link2, Plug, BadgeCheck], line: 'Integrate' },
} satisfies Record<string, { who: Name[]; icons: LucideIcon[]; line: string }>

/** What the board of the audit panel shows between its heading and its plan. */
function Agenda({ page }: { page: keyof typeof meetings }) {
  if (page === 'optimisation')
    return [22, 34, 30, 50, 62, 78].map((bar, i) => (
      <rect key={bar} className={i % 2 ? flat.blueTint : flat.violetTint} x={214 + i * 24} y={148 - bar} width="16" height={bar} rx="4" data-build="grow" data-at={0.1 + i * 0.08} />
    ))
  if (page === 'automation')
    return [0, 1, 2].map(i => (
      <g key={i}>
        <Bar x={214} y={74 + i * 28} w={[78, 62, 70][i] ?? 70} h={9} />
        <rect className={i === 1 ? flat.blue : flat.violet} x="312" y={68 + i * 28} width="38" height="20" rx="10" data-build="pop" data-at={0.2 + i * 0.15} />
        <circle className={flat.white} cx="340" cy={78 + i * 28} r="7" />
      </g>
    ))
  return [0, 1].map(i => (
    <g key={i}>
      <rect className={flat.violetSoft} x="214" y={72 + i * 42} width="52" height="30" rx="8" />
      <path className={i ? flat.curveBlue : flat.curve} d={`M266 ${87 + i * 42}H302`} pathLength={1} data-build="draw" data-at={0.2 + i * 0.2} />
      <rect className={flat.blueSoft} x="302" y={72 + i * 42} width="52" height="30" rx="8" />
    </g>
  ))
}

/** Three colleagues at one desk, with their plan on the screen behind them. `tall` suits the audit panel. */
export function TeamScene({ page, tall }: { page: keyof typeof meetings; tall?: boolean }) {
  const { who, icons, line } = meetings[page]
  const h = tall ? 520 : 400
  const desk = h - 34
  const screen = desk - 204

  return (
    <Scene h={h}>
      <Page x={76} y={24} w={388} h={screen + 20}>
        <Words x={24} y={56} size={19} head>
          {line}
        </Words>
        {tall && (
          <>
            <Bar x={24} y={74} w={150} h={9} />
            <Bar x={24} y={94} w={104} h={9} tone="blueTint" />
            <Agenda page={page} />
          </>
        )}
        <Tick x={356} y={50} at={0.75} />
      </Page>
      <Flow d={`M150 ${screen - 40}H390`} at={0} span={0.5} />
      {icons.map((icon, i) => (
        <Tile key={i} icon={icon} x={150 + i * 120} y={screen - 40} at={0.1 + i * 0.2} size={64} blue={i === 1} />
      ))}
      {who.map((name, i) => (
        <AtDesk key={name} who={name} x={104 + i * 166} y={desk} scale={i === 1 ? 1.2 : 1.1} />
      ))}
      <Laptop x={188} y={desk} w={92} />
      <Pop x={358} y={desk - 16} at={0.3}>
        <rect className={flat.white} x="-13" y="-14" width="26" height="30" rx="5" />
        <path className={flat.outline} d="M13 -8H20A5 5 0 0 1 20 6H13" />
      </Pop>
      <Desk y={desk} />
    </Scene>
  )
}
