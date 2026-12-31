import type { CSSProperties } from 'react'
import { Stats } from '@/shared/components/sections/Stats'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { clients } from '../../data/clients'
import styles from './ClientsAndStats.module.css'
import { ClientsAndStatsMotion } from './ClientsAndStatsMotion'

/** Gives every logo the same visual area, matched to the tile's proportions. */
function logoStyle(aspectRatio?: number): CSSProperties | undefined {
  if (!aspectRatio) return undefined
  const slotRatio = 1.9
  const width = Math.min(100, (Math.sqrt(0.9 * aspectRatio) * 100) / Math.sqrt(slotRatio))
  return {
    width: `${width.toFixed(1)}%`,
    maxHeight: `${Math.min(100, (width * slotRatio) / aspectRatio).toFixed(1)}%`,
  }
}

export function ClientsAndStats() {
  return (
    <ClientsAndStatsMotion data-motion="wrapper">
      <section className={styles.clientsSection} aria-labelledby="clients-heading">
        {/* The number and words on the left, the clients on the right */}
        <div className={styles.columns}>
          <div className={styles.intro}>
            <SectionIntro
              id="clients-heading"
              kicker="We work with"
              figure="550+"
              heading="Ecommerce Companies Growing with Our Technical Solutions"
              lead="We work with businesses to streamline processes and enhance efficiency through tailored solutions."
            />
          </div>

          <ul className={styles.logos} data-motion="logos">
            {clients.map(({ name, src, aspectRatio, faint }) => (
              <li className={cx(styles.logo, faint && styles.faint)} key={src} data-motion="logo">
                <img
                  src={src}
                  width={aspectRatio && Math.round(100 * aspectRatio)}
                  height={aspectRatio && 100}
                  style={logoStyle(aspectRatio)}
                  alt={name ?? 'Client logo'}
                  loading="lazy"
                  decoding="async"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Stats />
    </ClientsAndStatsMotion>
  )
}
