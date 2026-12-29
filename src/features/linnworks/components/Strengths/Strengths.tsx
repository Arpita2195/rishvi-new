import { GlowList, glowStyles } from '@/shared/components/ui/GlowList'
import { CardIcon } from '../CardIcon'
import styles from './Strengths.module.css'

/** The three highlight cards near the end of a category page. */
export function Strengths({ items }: { items: { title: string; text: string }[] }) {
  return (
    <GlowList className={styles.list}>
      {items.map(({ title, text }, i) => (
        <li key={title} className={styles.item} data-motion="reveal" data-delay={i * 0.06}>
          <div className={`${styles.card} ${glowStyles.card}`} data-motion="card">
            <span className={glowStyles.glow} data-motion="glow" aria-hidden="true" />
            <CardIcon title={title} />
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </GlowList>
  )
}
