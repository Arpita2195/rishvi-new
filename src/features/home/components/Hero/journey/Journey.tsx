import type { ReactNode } from 'react'
import { moveTo, toPixels } from '@/shared/components/ui/Isometric'
import { pageHref } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { Parcel } from '../../Stations'
import { Accounts, Arrow, Home, Hub, Lane, Marketing, Office, Shop, Studio, Van, Warehouse } from './buildings'
import { boards, steps, tall, wide, type Building, type Place, type Plan } from './plans'
import styles from './Journey.module.css'

const drawings: Record<Building, () => ReactNode> = {
  shopLeft: () => <Shop />,
  shopMiddle: () => <Shop blue />,
  shopRight: () => <Shop />,
  hub: Hub,
  warehouse: Warehouse,
  home: Home,
  accounts: Accounts,
  office: Office,
  studio: Studio,
  marketing: Marketing,
}

type Traveller = 'order' | 'goods' | 'van' | 'doorstep'

/** Something that JourneyMotion moves; `data-way` has the stops in pixels of the drawing, from its first place. */
function Moving({ name, way, children }: { name: Traveller; way: readonly Place[]; children: ReactNode }) {
  const [start, ...stops] = way
  if (!start) return null
  const from = toPixels(start)
  const pixels = stops.map(stop => {
    const { x, y } = toPixels(stop)
    return `${(x - from.x).toFixed(1)},${(y - from.y).toFixed(1)}`
  })
  return (
    <g transform={moveTo(start)}>
      <g className={styles[name]} data-traveller={name} data-way={pixels.join(' ')}>
        {children}
      </g>
    </g>
  )
}

const Order = () => (
  <g className={styles.orderParcel}>
    <Parcel at={[0, 0, 0]} s={0.95} />
  </g>
)

function Drawing({ plan, className }: { plan: Plan; className?: string }) {
  const { view, buildings, lanes, arrows, order, goods, van, doorstep } = plan
  const place = (spot: Place) => {
    const { x, y } = toPixels([...spot, -0.4])
    return { left: `${((x - view.x) / view.w) * 100}%`, top: `${((y - view.y) / view.h) * 100}%` }
  }
  return (
    <div className={cx(styles.world, className)} data-journey>
      <svg className={styles.drawing} viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`} aria-hidden="true" focusable="false">
        {lanes.map(([from, to], i) => <Lane key={i} from={from} to={to} />)}
        {arrows.map(([at, to], i) => <Arrow key={i} at={at} to={to} />)}
        {buildings.map(([name, at]) => {
          const Building = drawings[name]
          return (
            <g key={name}>
              {name === 'hub' && <Moving name="order" way={order}><Order /></Moving>}
              {name === 'home' && <Moving name="van" way={van}><Van /></Moving>}
              <g transform={moveTo(at)}><Building /></g>
              {name === 'warehouse' && <Moving name="goods" way={goods}><Order /></Moving>}
              {name === 'home' && <Moving name="doorstep" way={[doorstep]}><Order /></Moving>}
            </g>
          )
        })}
      </svg>
      {steps.map(name => <span key={name} className={styles.step} style={place(plan.steps[name])}>{name}</span>)}
      {boards.map(({ id, name, note, href, Icon }) => (
        <a key={id} className={cx(styles.board, id === 'linnworks' && styles.main)} href={pageHref(href)} style={place(plan.boards[id])}>
          <Icon className={styles.icon} aria-hidden="true" />
          <span>{name}<small>{note}</small></span>
        </a>
      ))}
    </div>
  )
}

/** An order on its way: from the shops through Linnworks to the warehouse and the customer. */
export function Journey() {
  return (
    <>
      <Drawing plan={wide} className={styles.wide} />
      <Drawing plan={tall} className={styles.tall} />
    </>
  )
}
