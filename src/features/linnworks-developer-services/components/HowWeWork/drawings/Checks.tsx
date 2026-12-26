import { ChartColumn, Package, RefreshCw, ShoppingCart, Truck } from 'lucide-react'
import styles from './drawings.module.css'

const rows = [
  { icon: ShoppingCart, name: 150 },
  { icon: Package, name: 196 },
  { icon: Truck, name: 128 },
  { icon: RefreshCw, name: 176 },
  { icon: ChartColumn, name: 142 },
]

/** Testing: a list of checks that are ticked off, with the progress below. */
export function Checks() {
  return (
    <svg className={styles.svg} viewBox="0 0 600 420" focusable="false">
      <defs>
        <linearGradient id="checks-fill" x1="0" y1="0" x2="1" y2="0">
          <stop className={styles.from} />
          <stop className={styles.to} offset="1" />
        </linearGradient>
      </defs>

      {rows.map(({ icon: Icon, name }, i) => {
        const y = 24 + i * 66
        return (
          <g key={name}>
            <rect className={styles.row} x="44" y={y} width="512" height="54" rx="16" />
            <Icon className={styles.violet} x={66} y={y + 15} size={24} strokeWidth={1.7} />
            <rect className={styles.quiet} x="110" y={y + 22} width={name} height="10" rx="5" />
            <circle className={styles.open} cx="522" cy={y + 27} r="14" />
          </g>
        )
      })}
      <rect className={styles.track} x="44" y="370" width="512" height="12" rx="6" />
      {rows.map(({ name }, i) => {
        const y = 24 + i * 66
        return (
          <g key={name} data-build="pop">
            <circle fill="url(#checks-fill)" cx="522" cy={y + 27} r="16" />
            <path className={styles.tick} d={`M515 ${y + 27}L520 ${y + 32}L529 ${y + 22}`} />
          </g>
        )
      })}
      <rect data-build="growX" data-long="" fill="url(#checks-fill)" x="44" y="370" width="512" height="12" rx="6" />
    </svg>
  )
}
