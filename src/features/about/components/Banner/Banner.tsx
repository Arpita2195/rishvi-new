import { routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import styles from './Banner.module.css'

const LINES = 15

/** Thin curves in one long wave: wide apart at both sides, close together behind the title. */
const waves = Array.from({ length: LINES }, (_, i) => {
  const offset = i - (LINES - 1) / 2
  const left = 170 + offset * 30
  const middle = 140 + offset * 5
  const right = 110 + offset * 30
  return {
    d: `M 0 ${left} C 300 ${left - 130} 480 ${middle + 80} 800 ${middle} S 1300 ${right + 130} 1600 ${right}`,
    // White in the middle, towards blue above and violet below
    stroke: `color-mix(in srgb, ${offset < 0 ? 'var(--blue)' : 'var(--violet)'} ${Math.abs(offset) * 7}%, #fff)`,
  }
})

export function Banner() {
  return (
    <section className={styles.section} aria-labelledby="page-heading">
      <svg className={styles.waves} viewBox="0 0 1600 280" preserveAspectRatio="none" aria-hidden="true">
        {waves.map(({ d, stroke }) => (
          <path key={d} d={d} style={{ stroke }} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <div className={cx('wrap', styles.copy)}>
        <h1 id="page-heading" className={styles.heading}>
          About Us
        </h1>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <a href={routes.home}>Home</a> || <span aria-current="page">About Us</span>
        </nav>
      </div>
    </section>
  )
}
