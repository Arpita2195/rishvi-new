import type { CSSProperties, ReactNode } from 'react'
import { Blocks, Boxes, Code2, FileCheck2, Megaphone, Sparkles, Store, Workflow, type LucideIcon } from 'lucide-react'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import { moveTo, toPixels } from '@/shared/components/ui/Isometric'
import { pageHref, routes, type RoutePath } from '@/shared/config/routes'
import { BLOCK, CodeTower, Homes, InvoiceOffice, Lab, MediaTower, Modules, Park, Plaza, ShopStreet, Warehouse, Works } from './districts'
import { Block, Flat, Parcel, Van, type Spot } from './parts'
import { Symbol } from './Symbol'
import styles from './City.module.css'

/** From one block of the city to the next: the block and the road beside it. */
const STEP = 9.5
const VIEW = { x: -1300, y: -520, w: 2400, h: 1040 }
const middle = toPixels([BLOCK / 2, BLOCK / 2])

type Filler = 'homes' | 'homesBlue' | 'park'

interface Service {
  name: string
  href: RoutePath
  icon: LucideIcon
  /** The place of its block, counted from the square in the middle. */
  at: readonly [column: number, row: number]
  /** The spot on its roof where the symbol stands. */
  roof: Spot
  Drawing: () => ReactNode
}

const services: readonly Service[] = [
  { name: 'Linnworks', href: routes.linnworks, icon: Boxes, at: [-1, 0], roof: [3.7, 2.4, 3], Drawing: Warehouse },
  { name: 'Website Development', href: routes.websiteDevelopment, icon: Store, at: [0, -1], roof: [3.7, 1.7, 3.3], Drawing: ShopStreet },
  { name: 'Odoo Partner', href: routes.odooPartner, icon: Blocks, at: [1, -1], roof: [3.7, 2, 3.2], Drawing: Modules },
  { name: 'E-Invoicing', href: routes.uaeEInvoicing, icon: FileCheck2, at: [1, 0], roof: [3.7, 3.1, 3.2], Drawing: InvoiceOffice },
  { name: 'Linnworks AI Agent', href: routes.linnworksAiAgent, icon: Sparkles, at: [1, 1], roof: [3.7, 3, 1.8], Drawing: Lab },
  { name: 'Digital Marketing', href: routes.digitalMarketing, icon: Megaphone, at: [0, 1], roof: [3.8, 2.1, 3.4], Drawing: MediaTower },
  { name: 'Software Development', href: routes.softwareDevelopment, icon: Code2, at: [0, -2], roof: [3, 2.1, 2.8], Drawing: CodeTower },
  { name: 'Power Automate', href: routes.powerAutomate, icon: Workflow, at: [2, 0], roof: [2.3, 1.7, 2.4], Drawing: Works },
]

const rows = [-4, -3, -2, -1, 0, 1, 2, 3]
const columns = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4]
const inSight = (column: number, row: number) => Math.abs(column + row) <= 4 && column - row <= 5 && column - row >= -5
const fillers: readonly Filler[] = ['homes', 'park', 'homesBlue']

/** The vans: on the road below a row, at a moment of the drive (0 to 1). */
const vans: readonly { row: number; start: number; blue?: boolean; back?: boolean }[] = [
  { row: -1, start: 0.4 },
  { row: 0, start: 0.54, back: true, blue: true },
  { row: 1, start: 0.47 },
]

function Traffic({ row }: { row: number }) {
  return vans
    .filter(van => van.row === row)
    .map(({ start, blue, back }) => (
      <g key={start} transform={moveTo([0, row * STEP + BLOCK + (back ? 0.02 : 1.05)])}>
        <g className={cx(styles.drive, back && styles.driveBack)} style={{ '--start': start } as CSSProperties}>
          <Van blue={blue} back={back} />
        </g>
      </g>
    ))
}

function District({ column, row }: { column: number; row: number }) {
  const service = services.find(({ at }) => at[0] === column && at[1] === row)
  const isMiddle = column === 0 && row === 0
  const filler = fillers[(((column * 2 + row) % 3) + 3) % 3]
  return (
    <g transform={moveTo([column * STEP, row * STEP])}>
      <Block at={[0, 0, -0.18]} size={[BLOCK, BLOCK, 0.18]} tone="slab" />
      {isMiddle ? <Plaza /> : service ? <service.Drawing /> : <use href={`#city-${filler}`} className={styles.quiet} />}
    </g>
  )
}

/** The services of Rishvi as a city round its square, with the parcels of the customers on the way. */
export function City() {
  return (
    <>
      <div className={styles.world} data-world>
        <svg className={styles.drawing} viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="city-mark" gradientUnits="userSpaceOnUse" x1="6" y1="232" x2="232" y2="6">
              <stop offset="0" stopColor="#93bff0" />
              <stop offset="0.55" stopColor="#ae98ea" />
              <stop offset="1" stopColor="#d3a9ee" />
            </linearGradient>
            <linearGradient id="city-violet" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#a98df0" />
              <stop offset="1" stopColor="#8460dc" />
            </linearGradient>
            <linearGradient id="city-blue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#79b5f2" />
              <stop offset="1" stopColor="#4a8edc" />
            </linearGradient>
            <g id="city-homes">
              <Homes />
            </g>
            <g id="city-homesBlue">
              <Homes flip />
            </g>
            <g id="city-park">
              <Park />
            </g>
          </defs>
          <g transform={`translate(0 ${-middle.y})`}>
            {[-4, -3, -2, -1, 0, 1, 2, 3].map(i => (
              <g key={i}>
                <Flat at={[-48, i * STEP + BLOCK + 1, -0.18]} w={96} d={0.07} className={styles.marking} />
                <Flat at={[i * STEP + BLOCK + 1, -48, -0.18]} w={0.07} d={96} className={styles.marking} />
              </g>
            ))}
            {rows.map(row => (
              <g key={row}>
                {columns.filter(column => inSight(column, row)).map(column => (
                  <District key={column} column={column} row={row} />
                ))}
                <Traffic row={row} />
              </g>
            ))}
            <g className={styles.flight}>
              <g className={styles.hover}>
                <Parcel at={[-0.4, -0.4, 0]} s={0.8} />
                <path className={styles.rope} d="M-13 -12L-8 -30M13 -12L8 -30" />
                <path className={styles.droneArm} d="M-34 -38H34M-20 -46L20 -30" />
                <rect className={styles.droneBody} x="-13" y="-46" width="26" height="15" rx="7" />
                {[[-34, -40], [34, -40], [-20, -48], [20, -32]].map(([x, y]) => (
                  <ellipse key={x} className={styles.rotor} cx={x} cy={y} rx="13" ry="3.4" />
                ))}
              </g>
            </g>
          </g>
        </svg>
      </div>

      <div className={styles.fade} />

      <div className={styles.world} data-world>
        {services.map(({ name, href, icon, at: [column, row], roof: [across, along, up] }, i) => {
          const { x, y } = toPixels([column * STEP + across, row * STEP + along, up])
          const place = { left: `${((x - VIEW.x) / VIEW.w) * 100}%`, top: `${((y - middle.y - VIEW.y) / VIEW.h) * 100}%` }
          return (
            <a key={name} href={pageHref(href)} className={cx(styles.sign, i % 2 === 1 && styles.blueSign)} style={place}>
              <Symbol icon={icon} />
              <span className={styles.name}>{keepWhole(name)}</span>
            </a>
          )
        })}
      </div>
    </>
  )
}
