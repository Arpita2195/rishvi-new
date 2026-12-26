import styles from './ShapeShadow.module.css'

interface ShapeShadowProps {
  /** Id of the SVG filter; must be unique on the page. */
  id: string
  /** Outline from 0,0 to 1,1, the same as in the clip path. */
  path: string
}

/**
 * The soft shadow under a picture with an organic outline. It is drawn once, behind the picture;
 * a CSS drop-shadow around a moving picture would be drawn again in every frame.
 */
export function ShapeShadow({ id, path }: ShapeShadowProps) {
  return (
    <svg className={styles.shadow} viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <filter id={id} x="-0.3" y="-0.3" width="1.6" height="1.6" primitiveUnits="objectBoundingBox">
        <feGaussianBlur stdDeviation="0.028 0.04" />
      </filter>
      <path d={path} filter={`url(#${id})`} />
    </svg>
  )
}
