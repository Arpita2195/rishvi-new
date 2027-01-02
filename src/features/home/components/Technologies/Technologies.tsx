'use client'

import { useRef, type CSSProperties } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { introReveal } from '@/shared/animation/presets'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { technologies } from '../../data/technologies'
import { useTurns } from '../../useTurns'
import styles from './Technologies.module.css'

/** One category at a time, as a row of thick tiles that turn over one after the other when the next category comes. */
export function Technologies() {
  const intro = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const { root, active, plays, next, onKeyDown, tab } = useTurns(technologies.length)

  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      introReveal(intro.current!, [list.current])
    })
  })

  return (
    <section className={styles.section} aria-labelledby="technologies-heading">
      <div className="wrap">
        <SectionIntro
          id="technologies-heading"
          kicker="Technologies"
          heading="Technologies We Use"
          lead="The languages, frameworks and databases behind our apps, integrations and websites."
          centered
          ref={intro}
        />

        <div ref={root} className={cx(plays && styles.plays)}>
          <div className={styles.tabs} ref={list} role="tablist" aria-label="Technology categories" onKeyDown={onKeyDown}>
            {technologies.map(({ name }, i) => (
              <button key={name} {...tab(i)} id={`technology-tab-${i}`} aria-controls={`technology-${i}`} className={styles.tab}>
                {name}
                {i === active && <i className={styles.time} onAnimationEnd={next} aria-hidden="true" />}
              </button>
            ))}
          </div>

          <div className={styles.rows}>
            {technologies.map(({ name, items }, i) => (
              <div key={name} id={`technology-${i}`} className={cx(styles.row, i === active && styles.shown)} role="tabpanel" aria-labelledby={`technology-tab-${i}`}>
                <ul className={cx(styles.tiles, items.length === 4 && styles.four)}>
                  {items.map(({ name: item, logo }, place) => (
                    <li key={item} className={styles.slot} style={{ '--place': place } as CSSProperties}>
                      <div className={styles.tile}>
                        <img src={logo} alt={item} width={126} height={104} loading="lazy" decoding="async" />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
