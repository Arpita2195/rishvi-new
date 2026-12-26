import type { Metadata } from 'next'
import { Button } from '@/shared/components/ui/Button'
import { routes } from '@/shared/config/routes'
import styles from './not-found.module.css'

export const metadata: Metadata = {
  title: 'Page not found | Rishvi Ltd',
  alternates: { canonical: null },
}

export default function NotFound() {
  return (
    <section className={styles.section} aria-labelledby="page-heading">
      <div className="wrap">
        <p className="pill">404</p>
        <h1 id="page-heading" className={styles.heading}>
          Page not found
        </h1>
        <p className={styles.text}>The page you are looking for does not exist or has moved.</p>
        <Button href={routes.home}>Go to homepage</Button>
      </div>
    </section>
  )
}
