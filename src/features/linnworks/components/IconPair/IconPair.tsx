import styles from './IconPair.module.css'

/** An icon from the live site: in colour, and in white when the card is under the mouse. */
export function IconPair({ name, motion }: { name: string; motion?: 'marker' }) {
  return (
    <span className={styles.icon} data-motion={motion} aria-hidden="true">
      <img src={`/linnworks/macros/icons/${name}.webp`} alt="" width="300" height="300" />
      <img src={`/linnworks/macros/icons/${name}-white.webp`} alt="" width="300" height="300" />
    </span>
  )
}
