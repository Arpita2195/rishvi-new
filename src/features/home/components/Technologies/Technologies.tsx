'use client'

import { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { headingReveal } from '@/shared/animation/presets'
import { cx } from '@/shared/lib/cx'
import { technologies } from '../../data/technologies'
import styles from './Technologies.module.css'

export function Technologies() {
  const headerRef = useRef<HTMLDivElement>(null)
  const kickerRef = useRef<HTMLParagraphElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const tabsRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const groupRef = useRef<HTMLDivElement>(null)
  const marqueeTweenRef = useRef<gsap.core.Tween | null>(null)

  const [tab, setTab] = useState(technologies[0].name)
  const items = (technologies.find(({ name }) => name === tab) ?? technologies[0]).items

  // Repeat short lists so one half of the track is always wider than the screen
  const repeatCount = items.length <= 4 ? 3 : 2
  const halfItems = Array.from({ length: repeatCount }, (_, cycle) =>
    items.map(item => ({ ...item, cycle })),
  ).flat()

  // One-time entrance of the heading and tabs
  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      headingReveal({
        trigger: headerRef.current!,
        kicker: { target: kickerRef.current, y: 12, duration: 0.5 },
        heading: { target: headingRef.current!, at: 0.08 },
        then: [
          { target: subRef.current, y: 12, duration: 0.55, at: 0.2 },
          { target: tabsRef.current, y: 12, duration: 0.5, at: 0.3 },
        ],
      })
    })
  })

  // Seamless marquee, rebuilt when the category changes
  useGSAP(
    () => {
      gsap.matchMedia().add(media.motion, () => {
        gsap.fromTo(
          marqueeRef.current,
          { autoAlpha: 0.35, y: 6 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
            ease: 'power2.out',
            clearProps: 'opacity,visibility,transform',
          },
        )

        const halfWidth = groupRef.current!.getBoundingClientRect().width || 2200
        const duration = Math.max(18, halfWidth / 58)

        marqueeTweenRef.current = gsap.fromTo(
          trackRef.current,
          { xPercent: 0 },
          {
            xPercent: -50,
            duration,
            ease: 'none',
            repeat: -1,
          },
        )
      })
      return () => {
        marqueeTweenRef.current = null
      }
    },
    { dependencies: [tab], revertOnUpdate: true },
  )

  const setSpeed = (timeScale: number) => {
    if (marqueeTweenRef.current) {
      gsap.to(marqueeTweenRef.current, { timeScale, duration: 0.35, ease: 'power2.out' })
    }
  }
  const pauseMarquee = () => setSpeed(0)
  const resumeMarquee = () => setSpeed(1)

  return (
    <section className={styles.section} aria-labelledby="technologies-heading">
      <div className="wrap">
        <div className={styles.header} ref={headerRef}>
          <p className={styles.kicker} ref={kickerRef}>
            Technologies
          </p>
          <h2 id="technologies-heading" className={styles.heading} ref={headingRef}>
            Technologies we use
          </h2>
          <p className={styles.sub} ref={subRef}>
            Building secure, scalable and high-performance digital solutions.
          </p>

          <div className={styles.tabs} ref={tabsRef} role="tablist" aria-label="Technology categories">
            {technologies.map(({ name: category }) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={tab === category}
                className={cx(styles.tab, tab === category && styles.isActive)}
                onClick={() => setTab(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className={styles.marquee}
        ref={marqueeRef}
        onMouseEnter={pauseMarquee}
        onMouseLeave={resumeMarquee}
        onTouchStart={pauseMarquee}
        onTouchEnd={resumeMarquee}
        onTouchCancel={resumeMarquee}
      >
        <div className={styles.track} ref={trackRef}>
          <div className={styles.group} ref={groupRef}>
            {halfItems.map(({ name, logo, cycle }) => (
              <div
                className={cx(styles.card, cycle > 0 && styles.cardRepeat)}
                key={`a-${tab}-${cycle}-${name}`}
                aria-hidden={cycle > 0 ? 'true' : undefined}
              >
                <img src={logo} alt={cycle === 0 ? name : ''} loading="eager" decoding="async" />
              </div>
            ))}
          </div>

          <div className={cx(styles.group, styles.groupDup)} aria-hidden="true">
            {halfItems.map(({ name, logo, cycle }) => (
              <div className={styles.card} key={`b-${tab}-${cycle}-${name}`}>
                <img src={logo} alt="" loading="eager" decoding="async" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
