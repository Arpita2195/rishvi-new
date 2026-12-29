import { projects } from '../../data/content'
import styles from './HeroScreens.module.css'

/** Three of the sites, fanned out beside the title. */
export function HeroScreens() {
  const [first, second, third] = projects.filter(project => project.screens)
  return (
    <div className={styles.scene} aria-hidden="true">
      {[second, third, first].map(({ slug }) => (
        <span key={slug} className={styles.card}>
          <img src={`/portfolio/sites/${slug}-desktop.webp`} alt="" width={1000} height={625} />
        </span>
      ))}
    </div>
  )
}
