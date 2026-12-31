import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { pageHref } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { services, type ServiceId } from './services'
import styles from './Laptop.module.css'

/** The product that is sold in the picture. */
const Mug = () => (
  <svg className={styles.mug} viewBox="4 3 44 38">
    <path className={styles.handle} d="M34 14h4a6 6 0 0 1 0 14h-4" />
    <path className={styles.cup} d="M8 8h27v24a7 7 0 0 1-7 7H15a7 7 0 0 1-7-7z" />
    <ellipse className={styles.rim} cx="21.5" cy="8" rx="13.5" ry="4" />
    <path className={styles.band} d="M8 18h27v6H8z" />
  </svg>
)

const Tick = () => (
  <span className={styles.tick}>
    <Check />
  </span>
)

const Lines = ({ widths }: { widths: readonly string[] }) => widths.map(width => <i key={width} className={styles.line} style={{ width }} />)

/** What each card shows of its service. */
const previews: Record<ServiceId, ReactNode> = {
  marketing: <span className={styles.chat}>{['SEO', 'Ads', 'Email'].map(way => <span key={way}>{way}</span>)}</span>,
  shop: (
    <span className={styles.product}>
      <span className={styles.photo}><Mug /></span>
      <span className={styles.offer}>
        <Lines widths={['90%']} />
        <span className={styles.buy}>Buy now</span>
      </span>
    </span>
  ),
  stock: ['Shop', 'Amazon', 'eBay'].map(channel => <span key={channel} className={styles.channel}>{channel}<Tick /></span>),
  invoice: (
    <span className={styles.paper}>
      <Lines widths={['60%', '44%', '52%']} />
      <Tick />
    </span>
  ),
  accounts: <span className={styles.chart}>{[40, 58, 50, 76, 100].map(height => <i key={height} style={{ height: `${height}%` }} />)}</span>,
  agent: (
    <span className={styles.chat}>
      <span>Mugs are low</span>
      <span className={styles.answer}>Reorder 40</span>
    </span>
  ),
}

/** One order on a laptop, and the services that take care of it around the screen. */
export function Laptop({ className }: { className?: string }) {
  return (
    <div className={cx(styles.scene, className)}>
      <div className={styles.stage}>
        <div className={styles.laptop} aria-hidden="true">
          <div className={styles.shadow} />
          <div className={styles.lid}>
            <div className={styles.screen}>
              <Mug />
              <span className={styles.order}>Order 1042</span>
              <span className={styles.state}>On its way to your customer</span>
              <span className={styles.steps}>
                {services.map(({ id }) => <span key={id} className={cx(styles.step, styles[id])}><Check /></span>)}
              </span>
            </div>
          </div>
          <div className={styles.base} />
        </div>
        <ul className={styles.cards}>
          {services.map(({ id, name, href, Icon }) => (
            <li key={id} className={cx(styles.card, styles[id])}>
              <a href={pageHref(href)}>
                <span className={styles.name}><Icon className={styles.icon} aria-hidden="true" />{name}</span>
                <span className={styles.preview} aria-hidden="true">{previews[id]}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
