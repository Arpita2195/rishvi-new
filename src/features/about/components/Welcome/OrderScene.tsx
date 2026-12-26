import { Check, Package, ShoppingBag, ShoppingCart, Store, Truck } from 'lucide-react'
import { cx } from '@/shared/lib/cx'
import styles from './OrderScene.module.css'
import { OrderSceneMotion } from './OrderSceneMotion'

const channels = [Store, ShoppingCart, ShoppingBag]

// Drawn in a 640 x 600 box, like the positions in the CSS
const linesIn = [
  'M 92 112 C 200 112 190 300 320 300',
  'M 92 300 L 320 300',
  'M 92 488 C 200 488 190 300 320 300',
]
const linesOut = [
  'M 320 300 C 440 300 420 112 530 112',
  'M 320 300 L 530 300',
  'M 320 300 C 440 300 420 488 530 488',
]

/**
 * Orders from scattered shops run through Rishvi and come out as growth, checked stock
 * and deliveries. The markup is the finished picture; OrderSceneMotion plays it on scroll.
 */
export function OrderScene() {
  return (
    <OrderSceneMotion className={styles.scene} aria-hidden="true">
      <div className={styles.panel} />

      <svg className={styles.lines} viewBox="0 0 640 600" fill="none">
        <defs>
          <linearGradient id="order-line" gradientUnits="userSpaceOnUse" x1="92" y1="0" x2="530" y2="0">
            <stop offset="0" stopColor="#408ee3" />
            <stop offset="1" stopColor="#8f5bcf" />
          </linearGradient>
        </defs>
        {[...linesIn, ...linesOut].map((d, i) => (
          <g key={d}>
            <path d={d} className={styles.rail} />
            <path
              d={d}
              className={styles.line}
              pathLength={1}
              stroke="url(#order-line)"
              data-motion={i < linesIn.length ? 'lineIn' : 'lineOut'}
            />
            <path d={d} className={styles.flow} data-motion="flow" />
          </g>
        ))}
        {[...linesIn, ...linesOut].map((d, i) => (
          <g key={d} className={styles.parcel} data-motion={i < linesIn.length ? 'parcelIn' : 'parcelOut'}>
            <rect x="-17" y="-17" width="34" height="34" rx="10" />
            <Package x={-10} y={-10} width={20} height={20} strokeWidth={2} />
          </g>
        ))}
      </svg>

      {channels.map((Icon, i) => (
        <div key={i} className={cx(styles.channel, styles[`row${i + 1}`])} data-motion="channel">
          <Icon strokeWidth={1.8} />
        </div>
      ))}

      <div className={styles.hub} data-motion="hub">
        <span className={styles.ring} data-motion="ring" />
        <img src="/logo-icon.svg" alt="" width="238" height="238" data-motion="flower" />
      </div>

      <div className={cx(styles.card, styles.row1)} data-motion="card">
        <div className={styles.bars}>
          {[34, 52, 46, 72, 100].map(height => (
            <i key={height} style={{ height: `${height}%` }} data-motion="bar" />
          ))}
        </div>
      </div>
      <div className={cx(styles.card, styles.row2)} data-motion="card">
        <div className={styles.stock}>
          {[86, 62, 74].map(width => (
            <div key={width}>
              <b data-motion="tick">
                <Check strokeWidth={3.4} />
              </b>
              <i style={{ width: `${width}%` }} />
            </div>
          ))}
        </div>
      </div>
      <div className={cx(styles.card, styles.row3)} data-motion="card">
        <div className={styles.delivery}>
          <span data-motion="truck">
            <Truck strokeWidth={1.8} />
          </span>
          <i>
            <b data-motion="road" />
          </i>
        </div>
      </div>
    </OrderSceneMotion>
  )
}
