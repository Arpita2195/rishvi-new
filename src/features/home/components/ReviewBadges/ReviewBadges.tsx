import { pageHref, routes } from '@/shared/config/routes'
import { site } from '@/shared/config/site'
import { externalLinkProps } from '@/shared/lib/externalLink'
import styles from './ReviewBadges.module.css'

// No score here: it changes, so visitors read it on the review page itself
const badges = [
  {
    href: site.reviews.trustpilot,
    label: 'Reviews of Rishvi on Trustpilot, opens in a new tab',
    image: '/uploads/trustpilot-logo.webp',
    width: 134,
    height: 33,
  },
  {
    href: site.reviews.clutch,
    label: 'Rishvi on Clutch, opens in a new tab',
    image: '/uploads/clutch-logo.svg',
    width: 112,
    height: 32,
  },
  {
    href: pageHref(routes.linnworks),
    label: 'Linnworks Certified Partner',
    image: '/uploads/linnworks-certified-black.webp',
    width: 50,
    height: 66,
  },
]

/** Where to read more about Rishvi: two review sites and the Linnworks partner page. */
export function ReviewBadges() {
  return (
    <ul className={styles.row}>
      {badges.map(({ href, label, image, width, height }) => (
        <li key={href}>
          <a href={href} className={styles.badge} {...externalLinkProps(href)}>
            <img src={image} alt={label} width={width} height={height} loading="lazy" decoding="async" />
          </a>
        </li>
      ))}
    </ul>
  )
}
