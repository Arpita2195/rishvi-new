import { MapPin } from 'lucide-react'
import { drawingStyles as flat, Page, Tick } from '@/shared/components/ui/FlatDrawing'
import { Act } from '../../components/StoryDrawing'
import { AtDesk, Barcode, Glyph, Parcel, Words } from '../parts'
import { At, OrderRow, Stage, stageStyles, Status, Van, Way } from './stage'

const done = [
  ['Label printed', 2.9],
  ['Tracking added', 5.6],
  ['Order synced', 7],
] as const

const Order = () => (
  <Page x={0} y={0} w={250} h={196}>
    <Words x={16} y={47} size={15.5} head>
      Linnworks order
    </Words>
    <OrderRow y={60} w={226} order="#1048" on>
      <Status
        x={220}
        steps={[
          { name: 'New', tone: 'blue', at: 0.7 },
          { name: 'Shipped', tone: 'strong', at: 7 },
        ]}
      />
    </OrderRow>
    {done.map(([text, at], i) => (
      <g key={text}>
        <circle className={flat.violetSoft} cx="28" cy={115 + i * 30} r="10.5" />
        <Act does="show" at={at}>
          <Tick x={28} y={115 + i * 30} at={0} />
        </Act>
        <Words x={48} y={120 + i * 30} size={14.5}>
          {text}
        </Words>
      </g>
    ))}
  </Page>
)

/** The label with its words, as large as a card. */
const Label = () => (
  <>
    <rect className={stageStyles.sheet} width="190" height="128" rx="14" />
    <Words x={16} y={30} size={15} head>
      Shipping label
    </Words>
    <rect className={flat.violet} x="16" y="42" width="72" height="9" rx="4.5" />
    <rect className={flat.violetTint} x="16" y="57" width="104" height="7" rx="3.5" />
    <rect className={flat.blueSoft} x="140" y="42" width="34" height="24" rx="6" />
    <Glyph icon={MapPin} x={157} y={54} size={17} tone="iconBlue" />
    <Barcode x={16} y={76} w={158} h={38} />
  </>
)

/** A belt with a parcel that gets its label. */
const Belt = ({ w, from, to }: { w: number; from: number; to: number }) => (
  <>
    <Act does="slide" at={3.3} x={from - to}>
      <Parcel x={to} y={-80} scale={1.54} />
      <Act does="move" at={2.1} y={-46}>
        <rect className={flat.white} x={to + 14} y="-46" width="58" height="36" rx="4" />
        <Barcode x={to + 20} y={-40} w={46} h={24} />
      </Act>
    </Act>
    <rect className={flat.frame} width={w} height="26" rx="13" />
    {Array.from({ length: Math.floor(w / 38) }, (_, i) => (
      <circle key={i} className={flat.violetTint} cx={20 + i * 38} cy="13" r="6" />
    ))}
    <path className={stageStyles.leg} d={`M34 26V52M${w - 34} 26V52`} />
  </>
)

const Route = () => (
  <Act does="show" at={5.2}>
    <path className={flat.route} d="M0 44C24 -4 74 60 104 14" />
    <circle className={flat.violet} cx="0" cy="44" r="6" />
    <MapPin className={stageStyles.pin} x="88" y="-22" size={36} strokeWidth={2} />
  </Act>
)

/** An order gets its label, rides along the belt to the van and can be followed from then on. */
export function ShippingScene() {
  return (
    <Stage wide={[600, 420]} phone={[360, 560]}>
      {narrow =>
        narrow ? (
          <>
            <At x={55} y={8}>
              <Order />
            </At>
            <Way d="M116 204V222" at={1.2} />
            <At x={14} y={222}>
              <Label />
            </At>
            <At x={226} y={262}>
              <Route />
            </At>
            <At x={6} y={486}>
              <Belt w={190} from={6} to={88} />
            </At>
            <At x={186} y={424}>
              <Van />
            </At>
          </>
        ) : (
          <>
            <Way d="M376 82H402" at={1.2} />
            <Way d="M430 150V186C430 222 300 204 258 236" at={1.8} />
            <At x={130} y={10}>
              <Order />
            </At>
            <At x={402} y={22}>
              <Label />
            </At>
            <At x={470} y={214}>
              <Route />
            </At>
            <AtDesk who="lena" x={76} y={334} scale={1.12} />
            <At x={14} y={332}>
              <Belt w={402} from={182} to={290} />
            </At>
            <At x={420} y={280}>
              <Van />
            </At>
          </>
        )
      }
    </Stage>
  )
}
