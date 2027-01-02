import { pageHref, routes, type RoutePath } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import styles from './AboutOrbit.module.css'

interface OrbitNode {
  id: string
  label: string
  href: RoutePath
  ring: 'inner' | 'outer'
  angle: number
  tone: 'violet' | 'blue' | 'navy'
}

const NODES: readonly OrbitNode[] = [
  { id: 'odoo', label: 'Odoo ERP', href: routes.odooPartner, ring: 'inner', angle: 215, tone: 'violet' },
  { id: 'linnworks', label: 'Linnworks', href: routes.linnworks, ring: 'inner', angle: 35, tone: 'blue' },
  { id: 'uk', label: 'UK E-Invoicing', href: routes.ukEInvoicing, ring: 'outer', angle: 145, tone: 'navy' },
  { id: 'uae', label: 'UAE E-Invoicing', href: routes.uaeEInvoicing, ring: 'outer', angle: 325, tone: 'violet' },
  { id: 'web', label: 'Web & APIs', href: routes.websiteDevelopment, ring: 'outer', angle: 25, tone: 'blue' },
  { id: 'software', label: 'Automation', href: routes.powerAutomate, ring: 'outer', angle: 205, tone: 'navy' },
]

export function AboutOrbit() {
  const inner = NODES.filter((n) => n.ring === 'inner')
  const outer = NODES.filter((n) => n.ring === 'outer')

  return (
    <div className={styles.stage} data-motion="orbitStage">
      <div className={styles.ambient} aria-hidden="true" />

      <div className={styles.orbitSystem}>
        <div className={styles.trackGuideOuter} aria-hidden="true" />
        <div className={styles.trackGuideInner} aria-hidden="true" />

        <div className={styles.center}>
          <span className={styles.centerHalo} aria-hidden="true" />
          <div className={styles.centerCore}>
            <img
              src="/logo-icon.svg"
              alt="Rishvi"
              width="48"
              height="48"
              className={styles.logo}
            />
          </div>
          <span className={styles.centerCaption}>One Team</span>
        </div>

        <div className={cx(styles.track, styles.trackInner)}>
          {inner.map(({ id, label, href, angle, tone }) => (
            <div
              key={id}
              className={styles.spoke}
              style={{ transform: `rotate(${angle}deg)` }}
            >
              <div className={styles.anchorInner}>
                <div className={styles.uprightInner} style={{ ['--start' as string]: `${-angle}deg` }}>
                  <a href={pageHref(href)} className={styles.pill}>
                    <span className={cx(styles.dot, styles[`dot_${tone}`])} aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={cx(styles.track, styles.trackOuter)}>
          {outer.map(({ id, label, href, angle, tone }) => (
            <div
              key={id}
              className={styles.spoke}
              style={{ transform: `rotate(${angle}deg)` }}
            >
              <div className={styles.anchorOuter}>
                <div className={styles.uprightOuter} style={{ ['--start' as string]: `${-angle}deg` }}>
                  <a href={pageHref(href)} className={styles.pill}>
                    <span className={cx(styles.dot, styles[`dot_${tone}`])} aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
