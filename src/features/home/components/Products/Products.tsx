'use client'

import { ArrowRight } from 'lucide-react'
import { useRef, type CSSProperties, type KeyboardEvent, type PointerEvent, type WheelEvent } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, headingReveal } from '@/shared/animation/presets'
import { useReducedMotion } from '@/shared/animation/useReducedMotion'
import { pageHref } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { products } from '../../data/products'
import styles from './Products.module.css'
import { ProductVisual } from './ProductVisual'

const PRODUCTS = products
const TOTAL = PRODUCTS.length
const RING_ITEMS = [...PRODUCTS, ...PRODUCTS].map((item, ringIdx) => ({
  ...item,
  ringIdx,
  baseIdx: ringIdx % TOTAL,
}))
const RING_LEN = RING_ITEMS.length
const HALF_RING = RING_LEN / 2

function wrapRel(value: number) {
  let r = ((value % RING_LEN) + RING_LEN) % RING_LEN
  if (r >= HALF_RING) r -= RING_LEN
  return r
}

interface RingState {
  offset: number
  speedMul: number
  isHovered: boolean
  isDragging: boolean
  dragMoved: boolean
  pointerId: number | null
  startX: number
  startY: number
  startOffset: number
  lastX: number
  lastTime: number
  velocity: number
  lockedAxis: 'x' | null
  resumeTimer: ReturnType<typeof setTimeout> | null
  inView: boolean
  manualTween: gsap.core.Tween | null
  tiltX: number
  tiltY: number
}

export function Products() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const kickerRef = useRef<HTMLParagraphElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const orbOneRef = useRef<HTMLDivElement>(null)
  const orbTwoRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])

  const reducedMotion = useReducedMotion()

  const stateRef = useRef<RingState>({
    offset: 0,
    speedMul: 1,
    isHovered: false,
    isDragging: false,
    dragMoved: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startOffset: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    lockedAxis: null,
    resumeTimer: null,
    inView: false,
    manualTween: null,
    tiltX: 0,
    tiltY: 0,
  })

  // 3D ring layout & continuous ticker
  useGSAP(
    () => {
      const sectionEl = sectionRef.current
      const stageEl = stageRef.current
      if (!sectionEl || !stageEl) return

      const s = stateRef.current
      let stepPx = 312
      let isMobile = false

      const measure = () => {
        const w = stageEl.clientWidth || window.innerWidth
        isMobile = w < 600
        if (w < 440) stepPx = 186
        else if (w < 600) stepPx = 212
        else if (w < 920) stepPx = 278
        else stepPx = 312
      }

      const renderRing = () => {
        const cards = cardRefs.current
        for (let i = 0; i < RING_LEN; i++) {
          const el = cards[i]
          if (!el) continue

          const rel = wrapRel(i - s.offset)
          const dist = Math.abs(rel)
          const focus = Math.max(0, 1 - Math.min(dist, 2.5) / 2.5)
          const easedFocus = focus * focus * (3 - 2 * focus)

          // Proper 3D cylindrical carousel arc
          const x = rel * stepPx
          const z = (isMobile ? 16 : 54) * easedFocus - (1 - easedFocus) * (isMobile ? 150 : 140)
          const y = (1 - easedFocus) * (isMobile ? 12 : 16)
          const rotY = Math.max(-34, Math.min(34, -rel * (isMobile ? 22 : 14)))
          const scale = (isMobile ? 0.72 : 0.8) + (isMobile ? 0.28 : 0.24) * easedFocus
          const isCenter = dist < 0.45

          const cursorRx = isCenter ? s.tiltX : 0
          const cursorRy = isCenter ? s.tiltY : 0

          const opacity =
            dist > 3.1
              ? 0
              : dist > 2.2
                ? (3.1 - dist) * 0.52
                : (isMobile ? 0.2 : 0.5) + (isMobile ? 0.8 : 0.5) * easedFocus
          const zIndex = Math.round(40 - dist * 8)

          el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(1)}px) rotateY(${(rotY + cursorRy).toFixed(2)}deg) rotateX(${cursorRx.toFixed(2)}deg) scale(${scale.toFixed(4)})`
          el.style.opacity = opacity.toFixed(3)
          el.style.zIndex = String(zIndex)
          el.style.pointerEvents = opacity > 0.14 ? 'auto' : 'none'

          if (isCenter) el.classList.add(styles.isCenter)
          else el.classList.remove(styles.isCenter)
        }
      }

      measure()
      renderRing()
      window.addEventListener('resize', measure, { passive: true })
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
      ro?.observe(stageEl)

      const tick = (_time: number, deltaMs: number) => {
        const dt = Math.min(deltaMs || 16.67, 50) / 1000
        const shouldPlay = s.inView && !s.isHovered && !s.isDragging && !reducedMotion && !s.manualTween

        const targetMul = shouldPlay ? 1 : 0
        s.speedMul += (targetMul - s.speedMul) * Math.min(1, dt * 6)

        if (s.speedMul > 0.002 && !s.isDragging && !s.manualTween) {
          s.offset += dt * 0.23 * s.speedMul
        }
        renderRing()
      }

      gsap.ticker.add(tick)

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top bottom',
        end: 'bottom top',
        onEnter: () => {
          s.inView = true
        },
        onEnterBack: () => {
          s.inView = true
        },
        onLeave: () => {
          s.inView = false
        },
        onLeaveBack: () => {
          s.inView = false
        },
      })

      gsap.matchMedia().add(media.motion, () => {
        headingReveal({
          trigger: headerRef.current!,
          kicker: { target: kickerRef.current, y: 16, duration: 0.55 },
          heading: { target: headingRef.current!, at: 0.08, duration: 0.78 },
          then: [{ target: descRef.current, y: 16, duration: 0.6, at: 0.26 }],
        })

        gsap.from(stageEl, {
          y: 34,
          autoAlpha: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: CLEAR_REVEAL,
          scrollTrigger: {
            trigger: stageEl,
            start: 'top 86%',
            once: true,
          },
        })

        gsap.to(orbOneRef.current, {
          yPercent: 16,
          xPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        })

        gsap.to(orbTwoRef.current, {
          yPercent: -16,
          xPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
      })

      return () => {
        gsap.ticker.remove(tick)
        window.removeEventListener('resize', measure)
        ro?.disconnect()
        s.manualTween?.kill()
        clearTimeout(s.resumeTimer ?? undefined)
      }
    },
    { dependencies: [reducedMotion], revertOnUpdate: true },
  )

  const scheduleResume = () => {
    const s = stateRef.current
    clearTimeout(s.resumeTimer ?? undefined)
    s.resumeTimer = setTimeout(() => {
      s.manualTween = null
    }, 1200)
  }

  const animateToOffset = (nextOffset: number) => {
    const s = stateRef.current
    s.manualTween?.kill()
    clearTimeout(s.resumeTimer ?? undefined)
    s.manualTween = gsap.to(s, {
      offset: nextOffset,
      duration: 0.65,
      ease: 'power3.out',
      onComplete: () => {
        s.manualTween = null
      },
    })
    scheduleResume()
  }

  const goToProduct = (idx: number) => {
    const s = stateRef.current
    const currentWrapped = ((s.offset % RING_LEN) + RING_LEN) % RING_LEN
    const diffA = wrapRel(idx - currentWrapped)
    const diffB = wrapRel(idx + TOTAL - currentWrapped)
    const bestDiff = Math.abs(diffA) <= Math.abs(diffB) ? diffA : diffB
    animateToOffset(s.offset + bestDiff)
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    // Allow direct clicks on Explore Product links without capturing pointer
    if ((e.target as Element).closest('a')) return
    if (e.pointerType === 'mouse' && e.button !== 0) return

    const s = stateRef.current
    s.manualTween?.kill()
    s.manualTween = null
    clearTimeout(s.resumeTimer ?? undefined)
    s.pointerId = e.pointerId
    s.startX = e.clientX
    s.startY = e.clientY
    s.lastX = e.clientX
    s.lastTime = performance.now()
    s.startOffset = s.offset
    s.dragMoved = false
    s.velocity = 0
    s.isDragging = true
    s.lockedAxis = e.pointerType === 'mouse' ? 'x' : null
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current
    const stage = stageRef.current
    if (!stage) return

    if (s.isDragging && s.pointerId === e.pointerId) {
      const dx = e.clientX - s.startX
      const dy = e.clientY - s.startY

      if (!s.lockedAxis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
        if (Math.abs(dy) > Math.abs(dx) * 1.15) {
          s.isDragging = false
          s.pointerId = null
          return
        }
        s.lockedAxis = 'x'
      }

      if (s.lockedAxis !== 'x') return

      if (Math.abs(dx) > 6) {
        s.dragMoved = true
        if (!stage.hasPointerCapture?.(e.pointerId)) {
          stage.setPointerCapture?.(e.pointerId)
        }
      }

      const w = stage.clientWidth || window.innerWidth
      const pxPerCard = w < 440 ? 186 : w < 600 ? 212 : w < 920 ? 278 : 312

      const now = performance.now()
      const dt = Math.max(8, now - s.lastTime)
      const step = (e.clientX - s.lastX) / pxPerCard
      s.velocity = -step / (dt / 1000)
      s.lastX = e.clientX
      s.lastTime = now

      s.offset = s.startOffset - dx / pxPerCard
      return
    }

    // Subtle 3D cursor tilt on desktop hover
    if (e.pointerType === 'mouse' && !reducedMotion) {
      const rect = stage.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      gsap.to(s, {
        tiltY: nx * 5.5,
        tiltX: -ny * 4.5,
        duration: 0.4,
        ease: 'power2.out',
      })
    }
  }

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current
    if (!s.isDragging || s.pointerId !== e.pointerId) return
    s.isDragging = false
    s.pointerId = null
    if (stageRef.current?.hasPointerCapture?.(e.pointerId)) {
      stageRef.current.releasePointerCapture(e.pointerId)
    }

    if (Math.abs(s.velocity) > 0.25) {
      const momentum = Math.max(-2, Math.min(2, s.velocity * 0.26))
      animateToOffset(Math.round(s.offset + momentum))
    } else if (s.dragMoved) {
      animateToOffset(Math.round(s.offset))
    }
    setTimeout(() => {
      s.dragMoved = false
    }, 60)
  }

  const onMouseLeave = () => {
    const s = stateRef.current
    s.isHovered = false
    gsap.to(s, {
      tiltX: 0,
      tiltY: 0,
      duration: 0.5,
      ease: 'power2.out',
    })
  }

  const onWheel = (e: WheelEvent<HTMLDivElement>) => {
    // Allow horizontal trackpad scroll or Shift+Wheel to glide carousel cleanly
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0
    if (!delta) return
    e.preventDefault()
    const s = stateRef.current
    s.manualTween?.kill()
    s.manualTween = null
    s.offset += delta / 260
    scheduleResume()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const s = stateRef.current
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      animateToOffset(Math.round(s.offset) + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      animateToOffset(Math.round(s.offset) - 1)
    }
  }

  return (
    <section className={styles.productsSection} ref={sectionRef} aria-labelledby="products-heading">
      <div className={styles.productsGrain} aria-hidden="true" />
      <div className={cx(styles.productsOrb, styles.productsOrb1)} ref={orbOneRef} aria-hidden="true" />
      <div className={cx(styles.productsOrb, styles.productsOrb2)} ref={orbTwoRef} aria-hidden="true" />

      <div className={cx('wrap', styles.productsHeader)} ref={headerRef}>
        <p className={styles.productsEyebrow} ref={kickerRef}>
          OUR PRODUCT ECOSYSTEM
        </p>
        <h2 id="products-heading" className={styles.productsHeading} ref={headingRef}>
          Explore Our Powerful Products
        </h2>
        <p className={styles.productsSub} ref={descRef}>
          Discover intelligent solutions designed to simplify operations, optimise workflows and accelerate
          business growth.
        </p>
      </div>

      <div
        className={styles.productsStage}
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Rishvi Hyper Commerce product showcase"
        onKeyDown={onKeyDown}
        onWheel={onWheel}
        onMouseEnter={() => {
          stateRef.current.isHovered = true
        }}
        onMouseLeave={onMouseLeave}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <span className={cx(styles.productsCorner, styles.productsCornerTl)} aria-hidden="true" />
        <span className={cx(styles.productsCorner, styles.productsCornerTr)} aria-hidden="true" />
        <span className={cx(styles.productsCorner, styles.productsCornerBl)} aria-hidden="true" />
        <span className={cx(styles.productsCorner, styles.productsCornerBr)} aria-hidden="true" />

        <div className={styles.productsTrack}>
          {RING_ITEMS.map(item => (
            <article
              key={item.ringIdx}
              ref={el => {
                cardRefs.current[item.ringIdx] = el
              }}
              className={styles.productCard}
              style={{ '--card-grad': item.gradient, '--card-glow': item.glow } as CSSProperties}
              onClick={e => {
                if (stateRef.current.dragMoved) {
                  e.preventDefault()
                  return
                }
                if ((e.target as Element).closest('a')) return
                goToProduct(item.baseIdx)
              }}
            >
              <div className={styles.productCardTop}>
                <span className={styles.productTag}>{item.tag}</span>
              </div>

              <div className={styles.productVisual}>
                <div className={styles.productVisualFloat}>
                  <ProductVisual id={item.id} />
                </div>
              </div>

              <div className={styles.productBody}>
                <h3 className={styles.productTitle}>{item.title}</h3>
                <p className={styles.productDesc}>{item.description}</p>
                <a
                  className={styles.productLink}
                  href={pageHref(item.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore Product
                  <ArrowRight
                    size={16}
                    strokeWidth={2.2}
                    className={styles.productArrow}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
