import { networkSites } from '@/shared/config/navigation'
import { pageHref, routes } from '@/shared/config/routes'
import { externalLinkProps } from '@/shared/lib/externalLink'
import styles from './NetworkBar.module.css'

export function NetworkBar() {
  return (
    <div className={styles.bar}>
      <div className="wrap">
        <span className={styles.label}>Explore More Across Our Network</span>
        <div className={styles.logos}>
          {networkSites.map(({ name, href, logo }) => (
            <a key={name} href={href} className={styles.pill} {...externalLinkProps(href)}>
              <img src={logo} alt={name} loading="lazy" />
            </a>
          ))}
          <a className={styles.linn} href={pageHref(routes.linnacademy2025)}>
            Discover Us at Linnacademy
          </a>
        </div>
      </div>
    </div>
  )
}
