import styles from './ShapeShadow.module.css'

interface ShapeShadowProps {
  /** Id of the SVG filter; must be unique on the page. */
  id: string
  /** Outline from 0,0 to 1,1, the same as in the clip path. */
  path: string
}

/**
 * Soft shadow under a picture with an organic outline, rendered with a pure CSS radial gradient
 * to avoid expensive SVG <feGaussianBlur> GPU filter passes while scrolling.
 */
export function ShapeShadow({ id: _id, path: _path }: ShapeShadowProps) {
  return <span className={styles.shadow} aria-hidden="true" />
}
