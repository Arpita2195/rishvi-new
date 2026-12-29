import { AlarmClock, Boxes, CalendarClock, ClipboardList, Database, FileSpreadsheet, Filter, KeyRound, Lock, MessageSquareText, Package, PackageCheck, Plug, Rocket, ScanSearch, ShieldCheck, ShoppingCart, Sparkles, Table2, Truck, UserRoundCheck, Warehouse } from 'lucide-react'
import { Bar, drawingStyles as flat, Page, Tick, Tile } from '@/shared/components/ui/FlatDrawing'
import { AtDesk, Bubble, Card, Desk, Flow, Glyph, Laptop, Level, partStyles as styles, Pill, Pop, Row, Scene, Words } from './parts'

// The drawings of Hyperstock AI, the Linnworks AI Agent and the MCP Server. All names and figures in them are samples.

/** Somebody asks for the stock of a product and reads the answer. */
export function AskScene() {
  return (
    <Scene h={430}>
      <Page x={150} y={26} w={366} h={302}>
        <Tile icon={Sparkles} x={34} y={50} at={0} size={36} />
        <Words x={62} y={56} size={16} head>
          Hyperstock AI
        </Words>
      </Page>
      <Bubble x={222} y={104} w={276} at={0.15} lines={['Where do we hold stock', 'for SKU ABC-123?']} />
      <Bubble x={168} y={184} w={292} h={124} at={0.4} answer>
        {[['Main warehouse', 0.82], ['Second site', 0.46], ['Shop', 0.22]].map(([name, part], i) => (
          <g key={name}>
            <Words x={16} y={33 + i * 34} size={15}>
              {name}
            </Words>
            <Level x={150} y={24 + i * 34} w={124} part={Number(part)} blue={i === 1} at={0.55 + i * 0.1} />
          </g>
        ))}
      </Bubble>
      <AtDesk who="lena" x={96} y={390} scale={1.16} />
      <Laptop x={196} y={390} w={104} />
      <Desk y={390} />
      <Tick x={460} y={184} at={0.9} />
    </Scene>
  )
}

/** The screens somebody would have to search, and the chat that answers instead. */
export function QuestionsScene() {
  const places = [
    { icon: Table2, label: 'Screens', x: 92 },
    { icon: Filter, label: 'Filters', x: 212 },
    { icon: Database, label: 'Exports', x: 332 },
    { icon: FileSpreadsheet, label: 'Sheets', x: 452 },
  ]
  return (
    <Scene h={890}>
      {places.map(({ icon, label, x }, i) => (
        <g key={label}>
          <Flow d={`M${x} 122C${x} 172 270 150 270 204`} at={0.1 + i * 0.05} wait={i * 0.7} blue={i % 2 === 1} />
          <Card x={x - 52} y={28} w={104} h={96}>
            <Glyph icon={icon} x={52} y={36} size={32} tone={i % 2 ? 'iconBlue' : 'icon'} />
            <Words x={52} y={78} size={15} anchor="middle">
              {label}
            </Words>
          </Card>
        </g>
      ))}

      <Page x={40} y={232} w={460} h={630} />
      <Tile icon={Sparkles} x={270} y={236} at={0} size={64} />

      <Bubble x={176} y={290} w={300} at={0.1} lines={['Which products could run out', 'in the next 14 days?']} />
      <Bubble x={64} y={368} w={344} h={166} at={0.25} answer>
        {[['Product A', 0.16, '3 days'], ['Product B', 0.4, '8 days'], ['Product C', 0.62, '12 days']].map(([name, part, days], i) => (
          <g key={name}>
            <Glyph icon={Package} x={30} y={34 + i * 48} tone={i % 2 ? 'iconBlue' : 'icon'} />
            <Words x={52} y={39 + i * 48} size={15}>
              {name}
            </Words>
            <Level x={142} y={29 + i * 48} w={110} part={Number(part)} blue={i % 2 === 1} at={0.35 + i * 0.08} />
            <Pill x={330} y={22 + i * 48} end>
              {String(days)}
            </Pill>
          </g>
        ))}
      </Bubble>

      <Bubble x={176} y={560} w={300} at={0.45} lines={['Which open orders are blocked', 'by stock?']} />
      <Bubble x={64} y={638} w={344} h={190} at={0.6} answer>
        {['Order 1001', 'Order 1002', 'Order 1003'].map((order, i) => (
          <Row key={order} x={14} y={14 + i * 55} w={316} h={46} icon={ShoppingCart} label={order} at={0.68 + i * 0.07}>
            <Pill x={304} y={10} end tone={i === 1 ? 'blue' : 'violet'}>
              {i === 1 ? 'Stock due' : 'Blocked'}
            </Pill>
          </Row>
        ))}
      </Bubble>
    </Scene>
  )
}

/** One question goes to four tools, and their results come back as one answer. */
export function JoinedScene() {
  const tools = [
    { x: 34, y: 160, label: 'Best-sellers' },
    { x: 282, y: 160, label: 'Stock on hand' },
    { x: 34, y: 322, label: 'Days of cover' },
    { x: 282, y: 322, label: 'Incoming stock' },
  ]
  return (
    <Scene h={690}>
      <Flow d="M270 92V486" at={0} span={0.6} />
      <Flow d="M270 130C270 152 152 134 152 164" at={0.05} still />
      <Flow d="M270 130C270 152 388 134 388 164" at={0.05} still />
      <Bubble x={76} y={26} w={388} at={0} lines={['Which best-sellers may run out before', 'the next delivery arrives?']} />
      {tools.map(({ x, y, label }, i) => (
        <Pop key={label} x={x} y={y} at={0.15 + i * 0.12}>
          <Card x={0} y={0} w={224} h={142}>
            <Words x={18} y={34} size={16} head>
              {label}
            </Words>
            {i === 0 && [64, 48, 36, 24].map((h, k) => <rect key={h} className={k % 2 ? flat.blue : flat.violet} x={22 + k * 46} y={124 - h} width="30" height={h} rx="5" data-build="grow" data-at={0.3 + k * 0.05} />)}
            {i === 1 && [0, 1, 2].map(k => <Level key={k} x={20} y={56 + k * 24} w={184} part={[0.34, 0.8, 0.56][k] ?? 0} blue={k === 1} at={0.42 + k * 0.05} />)}
            {i === 2 && (
              <>
                <path className={flat.curve} d="M22 58C60 62 84 74 110 86S170 112 202 118" pathLength={1} data-build="draw" data-at="0.5" />
                <path className={flat.plotLine} d="M20 100H204" />
              </>
            )}
            {i === 3 && (
              <>
                <Tile icon={Truck} x={46} y={86} at={0.6} size={52} blue />
                <Bar x={86} y={72} w={112} h={10} />
                <Bar x={86} y={92} w={76} h={10} tone="blueTint" />
              </>
            )}
          </Card>
        </Pop>
      ))}
      <Bubble x={50} y={492} w={440} h={172} at={0.72} answer>
        <Words x={20} y={34} size={16} head>
          One clear answer
        </Words>
        {[['Product A', 'At risk'], ['Product B', 'Covered']].map(([name, state], i) => (
          <Row key={name} x={16} y={50 + i * 54} w={408} h={46} icon={i ? PackageCheck : Package} label={name ?? ''} on={i === 0} at={0.8 + i * 0.08}>
            <Pill x={396} y={10} end tone={i ? 'blue' : 'strong'}>
              {state ?? ''}
            </Pill>
          </Row>
        ))}
      </Bubble>
    </Scene>
  )
}

/** The agent works through its morning jobs and waits for a person's yes. */
export function AgentScene() {
  return (
    <Scene h={410}>
      <Card x={34} y={28} w={284} h={262}>
        <Glyph icon={AlarmClock} x={32} y={34} size={26} />
        <Words x={56} y={40} size={17} head>
          Morning run
        </Words>
        {[
          { icon: Boxes, label: 'Stock checked' },
          { icon: ShoppingCart, label: 'Orders checked' },
          { icon: ClipboardList, label: 'Order prepared' },
        ].map(({ icon, label }, i) => (
          <g key={label}>
            <Row x={16} y={64 + i * 62} w={252} h={50} icon={icon} label={label} />
            <Tick x={246} y={89 + i * 62} at={0.15 + i * 0.18} />
          </g>
        ))}
      </Card>
      <Flow d="M318 160C356 160 350 116 390 116" at={0.55} />
      <Pop x={352} y={62} at={0.6} sway>
        <Card x={0} y={0} w={164} h={122}>
          <Words x={82} y={36} size={16} anchor="middle" head>
            Approve?
          </Words>
          <rect className={flat.violet} x="16" y="54" width="62" height="42" rx="11" />
          <path className={flat.markTick} d="M37 75L44 83L58 67" />
          <rect className={flat.violetSoft} x="86" y="54" width="62" height="42" rx="11" />
          <Bar x={102} y={71} w={30} h={8} tone="tint" />
        </Card>
      </Pop>
      <AtDesk who="maya" x={412} y={372} scale={1.12} />
      <Laptop x={312} y={372} w={104} />
      <Desk y={372} />
    </Scene>
  )
}

/** On the left a question and its answer; on the right a job that runs by itself and asks before it changes anything. */
export function VersusScene() {
  return (
    <Scene h={430} bare>
      <rect className={flat.violetSoft} x="6" y="6" width="256" height="418" rx="24" />
      <rect className={flat.blueSoft} x="278" y="6" width="256" height="418" rx="24" />
      <Tile icon={MessageSquareText} x={48} y={50} at={0} size={52} />
      <Words x={86} y={57} size={19} head>
        Assistant
      </Words>
      <Tile icon={Sparkles} x={320} y={50} at={0} size={52} blue />
      <Words x={358} y={57} size={19} head>
        Agent
      </Words>

      <Bubble x={66} y={108} w={180} at={0.15} lines={['What could run', 'out this fortnight?']} />
      <Bubble x={22} y={196} w={190} h={150} at={0.4} answer>
        {[0.3, 0.7, 0.5].map((part, i) => (
          <g key={part}>
            <Glyph icon={Package} x={28} y={34 + i * 42} tone={i % 2 ? 'iconBlue' : 'icon'} />
            <Level x={50} y={29 + i * 42} w={118} part={part} blue={i % 2 === 1} at={0.5 + i * 0.08} />
          </g>
        ))}
      </Bubble>
      <Pill x={22} y={372} size={15} tone="white">
        You ask
      </Pill>

      <Flow d="M330 120V316" at={0.1} span={0.6} blue />
      {[
        { icon: CalendarClock, label: 'Every morning' },
        { icon: ScanSearch, label: 'Gathers data' },
        { icon: ClipboardList, label: 'Prepares' },
        { icon: UserRoundCheck, label: 'You approve' },
      ].map(({ icon, label }, i) => (
        <g key={label}>
          <Tile icon={icon} x={330} y={126 + i * 64} at={0.15 + i * 0.16} size={46} blue={i % 2 === 0} />
          <Words x={366} y={132 + i * 64} size={16}>
            {label}
          </Words>
        </g>
      ))}
      <Pill x={294} y={372} size={15} tone="white">
        Runs by itself
      </Pill>
    </Scene>
  )
}

/** A custom agent goes from the first call to its schedule. */
export function CustomAgentScene() {
  const stages = [
    { icon: MessageSquareText, title: 'Discovery call', y: 26 },
    { icon: ClipboardList, title: 'Playbook and tools', y: 176 },
    { icon: ScanSearch, title: 'Test on your data', y: 326 },
    { icon: Rocket, title: 'Go live', y: 476 },
  ]
  return (
    <Scene h={620}>
      <Flow d="M96 60V540" at={0} span={0.8} />
      {stages.map(({ icon, title, y }, i) => (
        <g key={title}>
          <Tile icon={icon} x={96} y={y + 58} at={0.05 + i * 0.2} size={66} blue={i % 2 === 1} />
          <Card x={156} y={y} w={348} h={118}>
            <Words x={20} y={34} size={17} head>
              {title}
            </Words>
            {i === 0 && (
              <>
                <rect className={flat.violet} x="20" y="54" width="132" height="42" rx="12" />
                <Bar x={34} y={71} w={104} h={8} tone="white" />
                <rect className={flat.violetSoft} x="164" y="54" width="150" height="42" rx="12" />
                <Bar x={180} y={71} w={92} h={8} tone="tint" at={0.2} />
              </>
            )}
            {i === 1 && ['Read', 'Check', 'Approve'].map((name, k) => <Pill key={name} x={20 + k * 90} y={58} size={16} tone={k === 2 ? 'strong' : k ? 'blue' : 'violet'}>{name}</Pill>)}
            {i === 2 && (
              <>
                <Level x={20} y={60} w={236} part={0.9} at={0.5} />
                <Level x={20} y={84} w={236} part={0.64} blue at={0.55} />
                <Glyph icon={ShieldCheck} x={300} y={77} size={36} />
              </>
            )}
            {i === 3 && (
              <>
                <rect className={flat.violet} x="20" y="58" width="66" height="34" rx="17" />
                <circle className={flat.white} cx="69" cy="75" r="12" />
                <Words x={102} y={81} size={16} tone="soft">
                  Schedule on
                </Words>
              </>
            )}
          </Card>
          <Tick x={504} y={y + 8} at={0.2 + i * 0.2} />
        </g>
      ))}
    </Scene>
  )
}

/** An AI reaches Linnworks only through the guarded server between them. */
export function GuardedScene() {
  return (
    <Scene h={430}>
      <Flow d="M120 206H270" at={0.1} />
      <Flow d="M420 206H270" at={0.2} blue wait={1.4} />
      <Card x={30} y={130} w={150} h={152}>
        <Tile icon={Sparkles} x={75} y={58} at={0} size={68} />
        <Words x={75} y={126} size={17} anchor="middle" head>
          Your AI
        </Words>
      </Card>
      <Card x={360} y={130} w={150} h={152}>
        <Tile icon={Boxes} x={75} y={58} at={0.05} size={68} blue />
        <Words x={75} y={126} size={17} anchor="middle" head>
          Linnworks
        </Words>
      </Card>
      <path className={flat.shieldEdge} d="M270 88L348 118V206C348 262 314 298 270 318C226 298 192 262 192 206V118Z" />
      <Words x={270} y={166} size={18} tone="light" anchor="middle" head>
        MCP
      </Words>
      <Glyph icon={Lock} x={270} y={214} size={48} tone="iconLight" />
      {['Stock', 'Orders', 'Sales', 'Returns'].map((name, i) => (
        <Pop key={name} x={[92, 392, 74, 384][i]} y={[54, 48, 334, 340][i]} at={0.4 + i * 0.1} sway>
          <Pill x={0} y={0} size={17} tone="white">
            {name}
          </Pill>
        </Pop>
      ))}
    </Scene>
  )
}

/** The AI picks a named tool; the server fetches it from Linnworks. Tools can be switched on and off. */
export function ToolsScene() {
  const tools = [
    { name: 'get_low_stock_items', on: true },
    { name: 'get_purchase_orders', on: true },
    { name: 'get_stock_levels', on: true },
    { name: 'update_stock_levels', on: false },
  ]
  return (
    <Scene h={480}>
      <Flow d="M270 86V130" at={0} still />
      <Flow d="M270 362V404" at={0.6} blue still />
      <Pop x={270} y={60} at={0}>
        <rect className={styles.dark} x="-128" y="-34" width="256" height="68" rx="18" />
        <Glyph icon={Sparkles} x={-92} y={0} size={28} tone="iconLight" />
        <Words x={-64} y={6} size={17} tone="light" head>
          AI picks a tool
        </Words>
      </Pop>
      <Card x={60} y={126} w={420} h={240}>
        {tools.map(({ name, on }, i) => (
          <g key={name}>
            <Row x={16} y={16 + i * 53} w={388} h={45} icon={on ? KeyRound : Lock} label={name} on={i === 0}>
              <rect className={on ? flat.violet : flat.violetTint} x="332" y="11" width="42" height="23" rx="11.500" />
              <circle className={flat.white} cx={on ? 362 : 344} cy="22.500" r="8" />
            </Row>
          </g>
        ))}
      </Card>
      <Pop x={270} y={428} at={0.7}>
        <Card x={-128} y={-32} w={256} h={64} rx={18}>
          <Glyph icon={Boxes} x={36} y={32} size={28} tone="iconBlue" />
          <Words x={64} y={38} size={17} head>
            Linnworks data
          </Words>
        </Card>
      </Pop>
      <path className={styles.dot} d="M270 94V404" pathLength={1} />
    </Scene>
  )
}

/** Five raw calls on the left become one business question on the right. */
export function OneCallScene() {
  return (
    <Scene h={600}>
      <Card x={34} y={34} w={196} h={532}>
        <Words x={98} y={40} size={17} anchor="middle" head>
          Raw API
        </Words>
        {[0, 1, 2, 3, 4].map(i => (
          <g key={i}>
            <rect className={flat.violetSoft} x="18" y={64 + i * 90} width="160" height="70" rx="12" />
            <Glyph icon={Plug} x={48} y={99 + i * 90} size={26} tone={i % 2 ? 'iconBlue' : 'icon'} />
            <Bar x={74} y={84 + i * 90} w={86} h={9} />
            <Bar x={74} y={104 + i * 90} w={[58, 74, 48, 66, 54][i] ?? 50} h={9} tone="blueTint" />
          </g>
        ))}
      </Card>
      {[133, 223, 313, 403, 493].map((y, i) => (
        <Flow key={y} d={`M212 ${y}C266 ${y} 252 300 300 300`} at={0.05 + i * 0.06} wait={i * 0.5} blue={i % 2 === 1} />
      ))}
      <Pop x={400} y={300} at={0.4}>
        <Card x={-106} y={-150} w={212} h={300} rx={18}>
          <Tile icon={Sparkles} x={106} y={56} at={0.45} size={68} />
          <Words x={106} y={122} size={18} anchor="middle" head>
            One tool
          </Words>
          {['Dead stock', 'Blocked orders', 'Stock cover'].map((name, i) => (
            <Row key={name} x={16} y={142 + i * 48} w={180} h={40} label={name} on={i === 0} />
          ))}
        </Card>
      </Pop>
      <Pop x={400} y={504} at={0.75}>
        <Card x={-106} y={-28} w={212} h={62} rx={16}>
          <Glyph icon={ShieldCheck} x={34} y={31} size={30} />
          <Words x={60} y={37} size={16}>
            Guardrails on
          </Words>
        </Card>
      </Pop>
      <Pop x={400} y={86} at={0.65} sway>
        <Card x={-106} y={-34} w={212} h={62} rx={16}>
          <Glyph icon={Warehouse} x={34} y={31} size={28} tone="iconBlue" />
          <Words x={60} y={37} size={16}>
            Names to IDs
          </Words>
        </Card>
      </Pop>
    </Scene>
  )
}

