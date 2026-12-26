import { ChartColumn, Check, Layers, Receipt, ShoppingCart, Store, Truck, Unlink, Warehouse } from 'lucide-react'
import { Fragment } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './drawings.module.css'

/** The parts of a shop's setup around the hub, each with its line. `gap` marks a missing link. */
const nodes = [
  { icon: Store, x: 84, y: 82, line: 'M118 82H164Q180 82 180 98V174Q180 190 196 190H248' },
  { icon: Warehouse, x: 516, y: 82, line: 'M482 82H436Q420 82 420 98V174Q420 190 404 190H352' },
  { icon: ShoppingCart, x: 84, y: 210, line: 'M118 210H248' },
  { icon: Truck, x: 516, y: 210, line: 'M482 210H352', gap: [417, 210] },
  { icon: Receipt, x: 84, y: 338, line: 'M118 338H164Q180 338 180 322V246Q180 230 196 230H248', gap: [180, 284] },
  { icon: ChartColumn, x: 516, y: 338, line: 'M482 338H436Q420 338 420 322V246Q420 230 404 230H352' },
]

/** Consultation: the setup with its gaps. Deployment (`live`): every link made and switched on. */
export function SetupMap({ live = false }: { live?: boolean }) {
  return (
    <svg className={styles.svg} viewBox="0 0 600 420" focusable="false">
      {live && (
        <defs>
          <linearGradient id="live-fill" x1="0" y1="0" x2="1" y2="1">
            <stop className={styles.from} />
            <stop className={styles.to} offset="1" />
          </linearGradient>
        </defs>
      )}

      {live &&
        [118, 88].map(r => (
          <circle key={r} className={styles.halo} data-build="pop" cx="300" cy="210" r={r} />
        ))}
      <g data-build="pop">
        <rect
          className={live ? undefined : styles.card}
          fill={live ? 'url(#live-fill)' : undefined}
          x="248"
          y="158"
          width="104"
          height="104"
          rx="28"
        />
        <Layers className={live ? styles.white : styles.violet} x={276} y={186} size={48} strokeWidth={1.5} />
      </g>

      {nodes.map(({ icon: Icon, x, y, line, gap }) => (
        <Fragment key={line}>
          {gap && !live ? (
            <path className={styles.missing} data-build="fade" d={line} />
          ) : (
            <path className={cx(styles.link, live && styles.linkLive)} data-build="draw" d={line} pathLength={1} />
          )}
          <g data-build="pop">
            <rect className={styles.card} x={x - 34} y={y - 34} width="68" height="68" rx="19" />
            <Icon className={styles.navy} x={x - 14} y={y - 14} size={28} strokeWidth={1.6} />
          </g>
        </Fragment>
      ))}

      {nodes.map(
        ({ gap, line }) =>
          gap && (
            <g key={line} data-build="pop">
              <circle className={live ? styles.fixed : styles.gap} cx={gap[0]} cy={gap[1]} r="20" />
              {live ? (
                <Check className={styles.white} x={gap[0] - 10} y={gap[1] - 10} size={20} strokeWidth={2.6} />
              ) : (
                <Unlink className={styles.violet} x={gap[0] - 9} y={gap[1] - 9} size={18} strokeWidth={2} />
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
