import { ChartColumn, Check, Layers, Receipt, ShoppingCart, Store, Truck, Unlink, Warehouse } from 'lucide-react'
import { Fragment } from 'react'
import styles from './drawings.module.css'

/** The parts of a shop's setup around the hub, each with its line. `gap` marks a missing link. */
const nodes = [
  { icon: Store, x: 78, y: 82, line: 'M118 82H164Q180 82 180 98V174Q180 190 196 190H248' },
  { icon: Warehouse, x: 522, y: 82, line: 'M482 82H436Q420 82 420 98V174Q420 190 404 190H352' },
  { icon: ShoppingCart, x: 78, y: 210, line: 'M118 210H248' },
  { icon: Truck, x: 522, y: 210, line: 'M482 210H352', gap: [417, 210] },
  { icon: Receipt, x: 78, y: 338, line: 'M118 338H164Q180 338 180 322V246Q180 230 196 230H248', gap: [180, 284] },
  { icon: ChartColumn, x: 522, y: 338, line: 'M482 338H436Q420 338 420 322V246Q420 230 404 230H352' },
]

/** Consultation: the setup with its gaps. Deployment (`live`): every link made and switched on. */
export function SetupMap({ live = false }: { live?: boolean }) {
  const id = live ? 'live' : 'setup'
  return (
    <svg className={styles.svg} viewBox="0 0 600 420" focusable="false">
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="1" y2="1">
          <stop className={styles.from} />
          <stop className={styles.to} offset="1" />
        </linearGradient>
      </defs>

      <ellipse className={styles.ground} cx="300" cy="210" rx="236" ry="196" />

      {nodes.map(({ icon: Icon, x, y, line, gap }, i) => (
        <Fragment key={line}>
          {gap && !live ? (
            <path className={styles.missing} d={line} />
          ) : (
            <path className={styles.link} data-build="draw" d={line} pathLength={1} />
          )}
          <g data-build="pop">
            <rect className={styles.card} x={x - 44} y={y - 44} width="88" height="88" rx="22" />
            <rect className={i % 2 ? styles.blueTile : styles.violetTile} x={x - 29} y={y - 29} width="58" height="58" rx="16" />
            <Icon className={styles.white} x={x - 15} y={y - 15} size={30} strokeWidth={1.8} />
          </g>
        </Fragment>
      ))}

      <rect className={styles.hub} x="242" y="152" width="116" height="116" rx="32" />
      <rect fill={`url(#${id}-fill)`} x="250" y="160" width="100" height="100" rx="26" />
      <Layers className={styles.white} x={274} y={184} size={52} strokeWidth={1.6} />

      {nodes.map(
        ({ gap, line }) =>
          gap && (
            <g key={line} data-build="pop">
              <circle className={live ? styles.fixed : styles.gap} cx={gap[0]} cy={gap[1]} r="20" />
              {live ? (
                <Check className={styles.white} x={gap[0] - 10} y={gap[1] - 10} size={20} strokeWidth={2.6} />
              ) : (
                <Unlink className={styles.white} x={gap[0] - 9} y={gap[1] - 9} size={18} strokeWidth={2.2} />
              )}
            </g>
          ),
      )}

      {live && (
        <g>
          <rect className={styles.track} x="262" y="352" width="76" height="38" rx="19" />
          <rect data-build="fade" fill="url(#live-fill)" x="262" y="352" width="76" height="38" rx="19" />
          <circle className={styles.knob} data-build="slide" data-from="-38,0" data-solid="" cx="319" cy="371" r="14" />
        </g>
      )}
    </svg>
  )
}
