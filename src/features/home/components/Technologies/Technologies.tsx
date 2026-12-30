'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { introReveal } from '@/shared/animation/presets'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { technologies } from '../../data/technologies'
import styles from './Technologies.module.css'

/** From the inner orbit to the outer one. */
const orbits = [...technologies].reverse()

/** The technologies circle round the Rishvi mark, each category on its own orbit. A button brings one of them forward. */
export function Technologies() {
  const introRef = useRef<HTMLDivElement>(null)
  const tabsRef = useRef<HTMLDivElement>(null)
  const skyRef = useRef<HTMLDivElement>(null)
  const [chosen, setChosen] = useState<string | null>(null)

  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      introReveal(introRef.current!, [tabsRef.current])
    })
  })

  // The orbits turn only while they are on the screen
  useEffect(() => {
    const sky = skyRef.current
    if (!sky) return
    const observer = new IntersectionObserver(([entry]) => sky.toggleAttribute('data-asleep', !entry?.isIntersecting))
    observer.observe(sky)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={styles.section} aria-labelledby="technologies-heading">
      <div className="wrap">
        <SectionIntro
          id="technologies-heading"
          kicker="Technologies"
          heading="Technologies we use"
          lead="Building secure, scalable and high-performance digital solutions."
          centered
          ref={introRef}
        />

        <div className={styles.tabs} ref={tabsRef} role="group" aria-label="Technology categories">
          {technologies.map(({ name }) => (
            <button
              key={name}
              type="button"
              aria-pressed={chosen === name}
              className={cx(styles.tab, chosen === name && styles.isActive)}
              onClick={() => setChosen(chosen === name ? null : name)}
            >
              {name}
            </button>
          ))}
        </div>

        <div ref={skyRef} className={styles.sky}>
          <div className={styles.centre} aria-hidden="true">
            <img src="/logo-icon-white.svg" alt="" width={64} height={64} loading="lazy" />
          </div>
          {orbits.map(({ name, items }, i) => (
            <ul
              key={name}
              className={cx(styles.orbit, styles[`orbit${i + 1}`], chosen === name && styles.front, chosen && chosen !== name && styles.back)}
              aria-label={name}
            >
              {items.map(({ name: item, logo }, place) => (
                <li key={item} className={styles.moon} style={{ '--place': place / items.length } as CSSProperties}>
                  <img src={logo} alt={item} width={126} height={104} loading="lazy" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
