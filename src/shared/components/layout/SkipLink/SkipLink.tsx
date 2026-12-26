import styles from './SkipLink.module.css'

/** The first link on every page, for keyboard users: jumps past the menu. Only visible on focus. */
export function SkipLink() {
  return (
    <a href="#content" className={styles.link}>
      Skip to content
    </a>
  )
}
