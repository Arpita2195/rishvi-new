import { BarChart3, Boxes, MousePointer2, ScanBarcode, StickyNote, Zap } from 'lucide-react'
import { drawingStyles as flat, Page, ShopFront, Tick, Tile } from '@/shared/components/ui/FlatDrawing'
import { Act } from '../../components/StoryDrawing'
import { AtDesk, Desk, Laptop, Parcel, partStyles, Words } from '../parts'
import { At, CodeLines, LabelPrinter, OrderRow, Stage, stageStyles, Station, Status, Way } from './stage'

/** The Linnworks screen: the open orders, and the stock below them. */
function Workspace({ x, y, w }: { x: number; y: number; w: number }) {
  const row = w - 24
  const step = (w - 40) / 6
  return (
    <At x={x} y={y}>
      <Page x={0} y={0} w={w} h={262}>
        <Words x={14} y={46} size={15.5} head>
          Linnworks
        </Words>
        <Act does="show" at={1.9}>
          <OrderRow y={58} w={row} order="#1048" on>
            <Status
              x={row - 6}
              steps={[
                { name: 'New', tone: 'blue', at: 1.9 },
                { name: 'Ready', tone: 'white', at: 4.1 },
                { name: 'Shipped', tone: 'strong', at: 7.4 },
              ]}
            />
          </OrderRow>
        </Act>
        <OrderRow y={95} w={row} order="#1047">
          <Tick x={row - 20} y={16} at={0} />
        </OrderRow>
        <OrderRow y={132} w={row} order="#1046">
          <Tick x={row - 20} y={16} at={0} />
        </OrderRow>
        <Words x={14} y={190} size={14.5}>
          Stock
        </Words>
        {[26, 40, 33, 50, 44, 62].map((bar, i) => (
          <Act key={bar} does="grow" at={9.2 + i * 0.08} from={[0.9, 0.62, 0.8, 0.5, 0.7, 0.38][i]}>
            <rect className={i % 2 ? flat.blue : flat.violet} x={20 + i * step} y={250 - bar} width={step - 9} height={bar} rx="5" />
          </Act>
        ))}
      </Page>
    </At>
  )
}

const Shops = () => (
  <>
    <ShopFront x={0} y={2} scale={0.58} />
    <ShopFront x={74} y={2} scale={0.58} blue />
  </>
)

/** A rule that is switched on. */
const Rule = () => (
  <>
    <path className={stageStyles.line} d="M40 23H74" />
    <Tile icon={Zap} x={23} y={23} at={0} size={46} />
    <rect className={stageStyles.off} x="70" y="9" width="54" height="28" rx="14" />
    <Act does="show" at={3.1}>
      <rect className={flat.violet} x="70" y="9" width="54" height="28" rx="14" />
    </Act>
    <Act does="slide" at={3} x={-26}>
      <circle className={flat.white} cx="110" cy="23" r="10.5" />
    </Act>
  </>
)

/** A query, and the table it gives. */
const Script = () => (
  <>
    <rect className={flat.frame} width="104" height="70" rx="10" />
    <CodeLines x={12} y={21} size={13.5} gap={18} lines={['[SELECT] *', '[FROM] {stock}']} />
    <g transform="translate(82 46)">
      <rect className={flat.paper} width="60" height="38" rx="7" />
      <path className={flat.violet} d="M0 12V7A7 7 0 0 1 7 0H53A7 7 0 0 1 60 7V12Z" />
      {[19, 28].map(y => (
        <g key={y}>
          <rect className={flat.violetTint} x="8" y={y} width="22" height="4" rx="2" />
          <rect className={flat.blueTint} x="36" y={y} width="16" height="4" rx="2" />
        </g>
      ))}
    </g>
  </>
)

/** A button on the row of an order. */
const RowButton = () => (
  <>
    <rect className={partStyles.row} width="134" height="42" rx="11" />
    <Words x={12} y={26.5} size={14.5}>
      #1048
    </Words>
    <Act does="press" at={5.6}>
      <rect className={flat.violet} x="70" y="7" width="57" height="28" rx="9" />
      <Words x={98.5} y={26} size={14} tone="light" anchor="middle">
        Print
      </Words>
    </Act>
    <Act does="slide" at={4.9} x={16} y={20}>
      <MousePointer2 className={flat.pointer} x="114" y="26" size={26} strokeWidth={1.6} />
    </Act>
  </>
)

/** A phone with apps, 86 wide and 142 high. */
const Phone = () => (
  <>
    <rect className={flat.frame} width="86" height="142" rx="15" />
    <rect className={flat.white} x="5" y="5" width="76" height="132" rx="11" />
    <Words x={43} y={30} size={15} anchor="middle" head>
      Apps
    </Words>
    <Tile icon={Boxes} x={25} y={58} at={0} size={29} />
    <Tile icon={ScanBarcode} x={61} y={58} at={0} size={29} blue />
    <Tile icon={StickyNote} x={25} y={95} at={0} size={29} blue />
    <Tile icon={BarChart3} x={61} y={95} at={0} size={29} />
    <rect className={flat.violetTint} x="28" y="123" width="30" height="5" rx="2.5" />
    <Act does="show" at={10.8}>
      <circle className={flat.mark} cx="74" cy="44" r="9" />
      <path className={flat.tickLine} d="M70 44L73 47L78 41" />
    </Act>
  </>
)

const turns = { channels: [0.9, 2], macros: [2.7, 4], automation: [4.8, 6.4], scripts: [8.2, 9.6], apps: [10.4, 11.8] } as const

/**
 * An order goes through Linnworks: it comes in from a channel, a macro makes it ready, a button prints the label,
 * a script brings the stock up to date and the apps know about it.
 */
export function HubScene() {
  return (
    <Stage wide={[600, 470]} phone={[360, 664]}>
      {narrow =>
        narrow ? (
          <>
            <Workspace x={34} y={8} w={292} />
            <Way d="M88 306V270" at={1.2} />
            <Way d="M270 306V270" at={3.4} />
            <Station x={6} y={288} w={168} h={104} label="Channels" turn={[...turns.channels]}>
              <At x={14} y={14}>
                <Shops />
              </At>
            </Station>
            <Station x={186} y={288} w={168} h={104} label="Macros" turn={[...turns.macros]}>
              <At x={22} y={18}>
                <Rule />
              </At>
            </Station>
            <Station x={6} y={402} w={168} h={122} label="Automation" turn={[...turns.automation]}>
              <At x={17} y={24}>
                <RowButton />
              </At>
            </Station>
            <Station x={186} y={402} w={168} h={122} label="Custom Scripts" turn={[...turns.scripts]}>
              <At x={14} y={9} scale={0.92}>
                <Script />
              </At>
            </Station>
            <At x={30} y={528}>
              <LabelPrinter at={6.5} name="Shipping" />
            </At>
            <At x={152} y={604}>
              <Parcel x={0} y={0} scale={0.96} />
            </At>
            <At x={246} y={532} scale={0.86}>
              <Phone />
            </At>
          </>
        ) : (
          <>
            <Way d="M156 76H190" at={1.2} />
            <Way d="M152 218H190" at={3.4} />
            <Way d="M410 70H446" at={5.8} />
            <Way d="M410 214H442" at={8.7} />
            <Way d="M206 268C206 300 150 288 128 318" at={6} />
            <Way d="M394 268C394 300 470 286 492 306" at={10.1} />
            <Workspace x={186} y={12} w={228} />
            <Station x={0} y={22} w={160} h={112} label="Channels" turn={[...turns.channels]}>
              <At x={11} y={15}>
                <Shops />
              </At>
            </Station>
            <Station x={12} y={166} w={146} h={96} label="Macros" turn={[...turns.macros]}>
              <At x={11} y={14}>
                <Rule />
              </At>
            </Station>
            <Station x={442} y={16} w={154} h={98} label="Automation" turn={[...turns.automation]}>
              <At x={10} y={14}>
                <RowButton />
              </At>
            </Station>
            <Station x={434} y={140} w={166} h={128} label="Custom Scripts" turn={[...turns.scripts]}>
              <At x={12} y={12}>
                <Script />
              </At>
            </Station>
            <AtDesk who="lena" x={300} y={446} scale={0.98} />
            <Desk x={20} y={444} w={560} />
            <Laptop x={300} y={446} w={88} />
            <At x={52} y={320}>
              <LabelPrinter at={6.5} name="Shipping" />
            </At>
            <Parcel x={176} y={400} scale={0.86} blue />
            <At x={466} y={304}>
              <Phone />
            </At>
            <Parcel x={402} y={406} scale={0.74} />
          </>
        )
      }
    </Stage>
  )
}
