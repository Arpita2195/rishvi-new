import { Settings } from 'lucide-react'
import styles from './CardIcon.module.css'
import { cardIcons } from './icons'

/** The icon that fits the card with this title. */
export function CardIcon({ title, motion }: { title: string; motion?: 'marker' }) {
  const Icon = cardIcons[title] ?? Settings
  return (
    <span className={styles.icon} data-motion={motion} aria-hidden="true">
      <Icon size={28} strokeWidth={1.8} />
    </span>
  )
}
