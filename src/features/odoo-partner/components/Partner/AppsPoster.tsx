import {
  Boxes,
  CalendarDays,
  ChartColumn,
  Factory,
  Globe,
  Mail,
  Package,
  ReceiptText,
  ShoppingCart,
  Truck,
  Users,
  Wallet,
} from 'lucide-react'
import { cx } from '@/shared/lib/cx'
import styles from './AppsPoster.module.css'

const apps = [
  ShoppingCart, ReceiptText, Package, Users, Mail,
  Factory, Globe, Boxes, ChartColumn, Truck,
  Wallet, CalendarDays, ShoppingCart, Globe, Users,
]

/** The apps of one system, side by side. */
export function AppsPoster() {
  return (
    <svg className={styles.poster} viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="apps-back" x1="0" y1="0" x2="1" y2="1">
          <stop className={styles.from} />
          <stop className={styles.to} offset="1" />
        </linearGradient>
      </defs>
      <rect width="480" height="270" fill="url(#apps-back)" />
      {apps.map((Icon, i) => {
        const x = 26 + (i % 5) * 90
        const y = 15 + Math.floor(i / 5) * 84
        return (
          <g key={i}>
            <rect className={cx(styles.app, i % 3 === 1 && styles.appBlue)} x={x} y={y} width="68" height="68" rx="18" />
            <Icon className={styles.icon} x={x + 20} y={y + 20} size={28} strokeWidth={1.7} />
          </g>
        )
      })}
    </svg>
  )
}
