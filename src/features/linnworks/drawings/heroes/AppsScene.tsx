import { Boxes, ImageIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { drawingStyles as flat, Tick } from '@/shared/components/ui/FlatDrawing'
import { Act } from '../../components/StoryDrawing'
import { AtDesk, Barcode, Desk, Glyph, Laptop, Pill, Words } from '../parts'
import { At, Stage, stageStyles, Station } from './stage'

const ticks = (at: number) =>
  [0, 1, 2].map(i => (
    <g key={i} transform={`translate(14 ${14 + i * 24})`}>
      <rect className={flat.violetSoft} width="140" height="19" rx="6" />
      <Words x={9} y={14} size={13}>
        {`#104${8 - i}`}
      </Words>
      <Act does="show" at={at + i * 0.3}>
        <g transform="translate(126 9.5) scale(0.62)">
          <Tick x={0} y={0} at={0} />
        </g>
      </Act>
    </g>
  ))

const apps: { label: string; at: number; picture: ReactNode }[] = [
  { label: 'Order processing', at: 1, picture: ticks(1.7) },
  {
    label: 'Inventory',
    at: 3.4,
    picture: (
      <>
        <Glyph icon={Boxes} x={44} y={50} size={46} />
        <Act does="during" at={0.4} until={4.3}>
          <Words x={82} y={60} size={28} head>
            24
          </Words>
        </Act>
        <Act does="show" at={4.3}>
          <Words x={82} y={60} size={28} tone="violet" head>
            48
          </Words>
        </Act>
      </>
    ),
  },
  {
    label: 'Product listings',
    at: 5.6,
    picture: [0, 1].map(i => (
      <g key={i} transform={`translate(${16 + i * 72} 14)`}>
        <rect className={i ? flat.blueSoft : flat.violetSoft} width="64" height="68" rx="9" />
        <Glyph icon={ImageIcon} x={32} y={22} size={26} tone={i ? 'iconBlue' : 'icon'} />
        <Act does="show" at={6.3 + i * 0.3}>
          <Pill x={10} y={41} size={12.5} tone={i ? 'white' : 'strong'}>
            {i ? '£18' : '£12'}
          </Pill>
        </Act>
      </g>
    )),
  },
  {
    label: 'Shipping labels',
    at: 7.8,
    picture: (
      <>
        <rect className={flat.slot} x="34" y="12" width="100" height="70" rx="7" />
      <Act does="show" at={8.5}>
        <rect className={flat.paper} x="34" y="12" width="100" height="70" rx="7" />
        <rect className={flat.blue} x="44" y="21" width="38" height="7" rx="3.5" />
        <rect className={flat.violetTint} x="44" y="33" width="62" height="6" rx="3" />
        <Barcode x={44} y={46} w={80} h={27} />
      </Act>
      </>
    ),
  },
]

const App = ({ x, y, w, i }: { x: number; y: number; w: number; i: number }) => {
  const { label, at, picture } = apps[i]
  return (
    <Station x={x} y={y} w={w} h={124} label={label} size={w < 168 ? 13.8 : 15} turn={[at, at + 1.7]}>
      <At x={(w - 168) / 2} y={0}>
        {picture}
      </At>
    </Station>
  )
}

/** Linnworks with a socket for each app. The lamp of an app goes on when it is connected. */
const Core = () => (
  <>
    <rect className={flat.frame} width="156" height="208" rx="22" />
    <Words x={78} y={38} size={18} tone="light" anchor="middle" head>
      Linnworks
    </Words>
    {apps.map(({ label, at }, i) => (
      <g key={label} transform={`translate(${i % 2 ? 82 : 14} ${58 + Math.floor(i / 2) * 70})`}>
        <rect className={flat.glow} width="60" height="60" rx="14" />
        <Act does="show" at={at + 0.3}>
          <rect className={i % 3 ? flat.blue : flat.violet} width="60" height="60" rx="14" />
          <path className={flat.markTick} d="M19 31L27 39L42 22" />
        </Act>
      </g>
    ))}
  </>
)

/** Four custom apps, connected to Linnworks one after the other, each with its own job. */
export function AppsScene() {
  return (
    <Stage wide={[600, 470]} phone={[520, 470]}>
      {narrow => {
        const card = narrow ? 160 : 168
        const right = narrow ? 360 : 428
        const middle = narrow ? 260 : 300
        return (
          <>
            <path
              className={stageStyles.line}
              d={
                narrow
                  ? 'M158 88H184M336 88H362M158 224C174 224 168 172 184 172M362 224C346 224 352 172 336 172'
                  : 'M170 88H222M378 88H430M170 224C200 224 196 172 222 172M430 224C400 224 404 172 378 172'
              }
            />
            <App x={narrow ? 0 : 4} y={22} w={card} i={0} />
            <App x={right} y={22} w={card} i={1} />
            <App x={narrow ? 0 : 4} y={162} w={card} i={2} />
            <App x={right} y={162} w={card} i={3} />
            <At x={middle - 78} y={16}>
              <Core />
            </At>
            <AtDesk who="noah" x={middle} y={446} scale={1.12} />
            <Desk x={narrow ? 4 : 20} y={444} w={narrow ? 512 : 560} />
            <Laptop x={middle} y={446} w={96} />
            <At x={narrow ? 34 : 70} y={300}>
              <Shelf />
            </At>
            <At x={narrow ? 376 : 420} y={300}>
              <Shelf turned />
            </At>
          </>
        )
      }}
    </Stage>
  )
}

/** Stock in a rack, 110 wide and 144 high. */
const Shelf = ({ turned }: { turned?: boolean }) => (
  <>
    <path className={flat.connection} d="M3 0V144M107 0V144" />
    {[0, 1].map(level => (
      <g key={level} transform={`translate(0 ${level * 70})`}>
        <rect className={flat.navy} y="62" width="110" height="7" rx="3.5" />
        {[0, 1].map(i => (
          <g key={i} transform={`translate(${12 + i * 46} ${22 + ((i + level) % 2) * 6})`}>
            <rect className={(i + level + Number(turned ?? 0)) % 2 ? flat.blueTint : flat.violetTint} width="40" height={40 - ((i + level) % 2) * 6} rx="5" />
            <rect className={(i + level + Number(turned ?? 0)) % 2 ? flat.blue : flat.violet} x="15" width="10" height="13" />
          </g>
        ))}
      </g>
    ))}
  </>
)
