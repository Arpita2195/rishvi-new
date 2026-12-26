import { routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import styles from './Banner.module.css'

export function Banner() {
  return (
    <section className={styles.section} aria-labelledby="page-heading">
      <img src="/logo-icon.svg" alt="" width="238" height="238" className={cx(styles.flower, styles.left)} />
      <img src="/logo-icon.svg" alt="" width="238" height="238" className={cx(styles.flower, styles.right)} />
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
