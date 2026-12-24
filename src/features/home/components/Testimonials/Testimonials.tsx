'use client'

import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, headingReveal } from '@/shared/animation/presets'
import { useReducedMotion } from '@/shared/animation/useReducedMotion'
import { cx } from '@/shared/lib/cx'
import { testimonials } from '../../data/testimonials'
import { computeFanPose, continuousOffset, wrapIndex } from './fan'
import styles from './Testimonials.module.css'

const PASTEL_GRADIENTS = [
  'linear-gradient(145deg, #F5EEFF 0%, #E8DCFF 50%, #FCE8F5 100%)',
  'linear-gradient(145deg, #EEF3FF 0%, #E0E8FF 52%, #F1EAFF 100%)',
  'linear-gradient(145deg, #FDF0F7 0%, #F4E5FF 50%, #EAEBFF 100%)',
  'linear-gradient(145deg, #EDF4FF 0%, #E9E2FF 52%, #FAEBF6 100%)',
  'linear-gradient(145deg, #F6EEFF 0%, #EAE2FF 48%, #E6EFFF 100%)',
  'linear-gradient(145deg, #FCEEF6 0%, #F2E7FF 50%, #E9F0FF 100%)',
]

interface FanState {
  pos: number
  hoverX: number
  hoverY: number
  stageWidth: number
  tween: gsap.core.Tween | null
  hoverTween: gsap.core.Tween | null
  activeIdx: number
}

interface DragState {
  pointerId: number | null
  startX: number
  startY: number
  startPos: number
  lastX: number
  lastTime: number
  velocity: number
  moved: boolean
  lockedAxis: 'x' | 'y' | null
  suppressClick: boolean
}

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const kickerRef = useRef<HTMLParagraphElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const slotRefs = useRef<(HTMLDivElement | null)[]>([])

  const total = testimonials.length
  const [active, setActive] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const reducedMotion = useReducedMotion()

  // Mutable animation state (no React re-renders during 60fps drag/momentum)
  const animRef = useRef<FanState>({
    pos: 0,
    hoverX: 0,
    hoverY: 0,
    stageWidth: 1200,
    tween: null,
    hoverTween: null,
    activeIdx: 0,
  })

  const dragRef = useRef<DragState>({
    pointerId: null,
    startX: 0,
    startY: 0,
    startPos: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    moved: false,
    lockedAxis: null, // 'x' | 'y' | null
    suppressClick: false,
  })

  const applyFan = useCallback(() => {
    const { pos, hoverX, hoverY, stageWidth } = animRef.current
    const slots = slotRefs.current
    for (let i = 0; i < total; i++) {
      const el = slots[i]
      if (!el) continue
      const rel = continuousOffset(i, pos, total)
      const pose = computeFanPose(rel, stageWidth, hoverX, hoverY)
      gsap.set(el, {
        x: pose.x,
        y: pose.y,
        z: pose.z,
        rotationZ: pose.rotationZ,
        rotationY: pose.rotationY,
        rotationX: pose.rotationX,
        scale: pose.scale,
        opacity: pose.opacity,
        zIndex: pose.zIndex,
        force3D: true,
      })
      el.style.pointerEvents = pose.opacity > 0.15 ? 'auto' : 'none'
    }

    const nearest = wrapIndex(pos, total)
    if (nearest !== animRef.current.activeIdx) {
      animRef.current.activeIdx = nearest
      setActive(nearest)
    }
  }, [total])

  const animateToPos = useCallback(
    (targetPos: number, duration = 0.68) => {
      if (animRef.current.tween) animRef.current.tween.kill()

      if (reducedMotion) {
        animRef.current.pos = targetPos
        applyFan()
        return
      }

      animRef.current.tween = gsap.to(animRef.current, {
        pos: targetPos,
        duration,
        ease: 'power3.out',
        onUpdate: applyFan,
        onComplete: () => {
          // Keep pos bounded cleanly near 0..total-1 while idle
          const wrapped = wrapIndex(animRef.current.pos, total)
          animRef.current.pos = wrapped
          applyFan()
        },
      })
    },
    [applyFan, reducedMotion, total],
  )

  const goToIndex = useCallback(
    (targetIdx: number) => {
      const currentPos = animRef.current.pos
      const rel = continuousOffset(targetIdx, currentPos, total)
      animateToPos(currentPos + rel, 0.7)
    },
    [animateToPos, total],
  )

  const stepBy = useCallback(
    (delta: number) => {
      const nearest = Math.round(animRef.current.pos)
      animateToPos(nearest + delta, 0.62)
    },
    [animateToPos],
  )

  // Auto-advance every few seconds; pauses on hover/focus/drag, off-screen and hidden tabs
  useEffect(() => {
    const stage = stageRef.current
    const section = sectionRef.current
    if (!stage || !section || reducedMotion) return
    const AUTOPLAY_MS = 7000
    const paused = { hover: false, focus: false, visible: false }
    let timer: ReturnType<typeof setInterval> | undefined
    const tick = () => {
      if (paused.hover || paused.focus || !paused.visible || document.hidden) return
      if (dragRef.current.pointerId !== null) return
      stepBy(1)
    }
    const start = () => {
      clearInterval(timer)
      timer = setInterval(tick, AUTOPLAY_MS)
    }
    const onEnter = () => {
      paused.hover = true
    }
    const onLeave = () => {
      paused.hover = false
      start()
    }
    const onFocusIn = () => {
      paused.focus = true
    }
    const onFocusOut = () => {
      paused.focus = false
      start()
    }
    const onDown = () => {
      start()
    }
    stage.addEventListener('pointerenter', onEnter)
    stage.addEventListener('pointerleave', onLeave)
    stage.addEventListener('focusin', onFocusIn)
    stage.addEventListener('focusout', onFocusOut)
    stage.addEventListener('pointerup', onDown)
    const io = new IntersectionObserver(
      ([entry]) => {
        paused.visible = entry.isIntersecting
      },
      { threshold: 0.35 },
    )
    io.observe(section)
    start()
    return () => {
      clearInterval(timer)
      io.disconnect()
      stage.removeEventListener('pointerenter', onEnter)
      stage.removeEventListener('pointerleave', onLeave)
      stage.removeEventListener('focusin', onFocusIn)
      stage.removeEventListener('focusout', onFocusOut)
      stage.removeEventListener('pointerup', onDown)
    }
  }, [reducedMotion, stepBy])

  // Track stage width for responsive fan spacing
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const syncWidth = () => {
      animRef.current.stageWidth = el.clientWidth || window.innerWidth
      applyFan()
    }
    syncWidth()
    const ro = new ResizeObserver(syncWidth)
    ro.observe(el)
    return () => ro.disconnect()
  }, [applyFan])

  // Initial scroll reveal for the header and the fan
  useGSAP(() => {
    applyFan()

    gsap.matchMedia().add(media.motion, () => {
      headingReveal({
        trigger: headerRef.current!,
        kicker: { target: kickerRef.current, y: 14, duration: 0.5 },
        heading: { target: headingRef.current!, at: 0.08 },
        then: [{ target: subRef.current, y: 14, duration: 0.55, at: 0.22 }],
      })

      gsap.from(stageRef.current, {
        y: 28,
        autoAlpha: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: CLEAR_REVEAL,
        scrollTrigger: { trigger: stageRef.current, start: 'top 86%', once: true },
      })
    })

    const fan = animRef.current
    return () => {
      fan.tween?.kill()
      fan.hoverTween?.kill()
    }
  })

  const pxPerCard = () => {
    const w = animRef.current.stageWidth
    return w < 640 ? Math.min(240, w * 0.65) : w < 1024 ? 260 : 300
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    const stage = stageRef.current
    if (!stage) return

    if (animRef.current.tween) {
      animRef.current.tween.kill()
      animRef.current.tween = null
    }

    const now = performance.now()
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startPos: animRef.current.pos,
      lastX: e.clientX,
      lastTime: now,
      velocity: 0,
      moved: false,
      lockedAxis: e.pointerType === 'mouse' ? 'x' : null,
      suppressClick: false,
    }
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current
    if (!stage) return

    const dState = dragRef.current

    // Active drag tracking (mouse or touch)
    if (dState.pointerId === e.pointerId) {
      const dx = e.clientX - dState.startX
      const dy = e.clientY - dState.startY

      // For touch, disambiguate vertical page scroll vs horizontal fan swipe
      if (!dState.lockedAxis) {
        if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
          if (Math.abs(dx) >= Math.abs(dy)) {
            dState.lockedAxis = 'x'
            stage.setPointerCapture?.(e.pointerId)
            setIsDragging(true)
          } else {
            dState.lockedAxis = 'y'
            dState.pointerId = null
            return
          }
        } else {
          return
        }
      }

      if (dState.lockedAxis === 'x') {
        if (Math.abs(dx) > 6 && !dState.moved) {
          dState.moved = true
          dState.suppressClick = true
          if (e.pointerType === 'mouse') {
            stage.setPointerCapture?.(e.pointerId)
            setIsDragging(true)
          }
        }

        const now = performance.now()
        const dt = Math.max(8, now - dState.lastTime)
        const instVel = (e.clientX - dState.lastX) / dt // px per ms
        dState.velocity = dState.velocity * 0.65 + instVel * 0.35
        dState.lastX = e.clientX
        dState.lastTime = now

        animRef.current.pos = dState.startPos - dx / pxPerCard()
        applyFan()
      }
      return
    }

    // Subtle cursor-follow tilt while hovering over desktop stage
    if (e.pointerType === 'mouse' && !reducedMotion) {
      const rect = stage.getBoundingClientRect()
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1))
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1))

      if (animRef.current.hoverTween) animRef.current.hoverTween.kill()
      animRef.current.hoverTween = gsap.to(animRef.current, {
        hoverX: nx,
        hoverY: ny,
        duration: 0.45,
        ease: 'power2.out',
        onUpdate: applyFan,
      })
    }
  }

  const finishDrag = (e: PointerEvent<HTMLDivElement>) => {
    const dState = dragRef.current
    if (dState.pointerId !== e.pointerId) return

    const stage = stageRef.current
    if (stage?.hasPointerCapture?.(e.pointerId)) {
      stage.releasePointerCapture(e.pointerId)
    }

    const wasMoved = dState.moved
    const velocity = dState.velocity // px/ms
    dState.pointerId = null
    setIsDragging(false)

    if (!wasMoved) return

    // Momentum throw projection + smooth snap to nearest card
    const throwCards = Math.max(-2, Math.min(2, (-velocity * 240) / pxPerCard()))
    const projected = animRef.current.pos + throwCards
    const snapTarget = Math.round(projected)
    const dist = Math.abs(snapTarget - animRef.current.pos)
    const duration = Math.max(0.45, Math.min(0.85, 0.45 + dist * 0.2))

    animateToPos(snapTarget, duration)

    requestAnimationFrame(() => {
      dragRef.current.suppressClick = false
    })
  }

  const onPointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (dragRef.current.pointerId === e.pointerId) {
      finishDrag(e)
    }
    if (e.pointerType === 'mouse' && !reducedMotion) {
      if (animRef.current.hoverTween) animRef.current.hoverTween.kill()
      animRef.current.hoverTween = gsap.to(animRef.current, {
        hoverX: 0,
        hoverY: 0,
        duration: 0.6,
        ease: 'power3.out',
        onUpdate: applyFan,
      })
    }
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      stepBy(-1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      stepBy(1)
    }
  }

  return (
    <section className={styles.testimonialsSection} ref={sectionRef} aria-labelledby="testimonials-heading">
      <div className="wrap">
        <div className={styles.testimonialsHeader} ref={headerRef}>
          <p className={styles.testimonialsKicker} ref={kickerRef}>
            Testimonials
          </p>
          <h2 id="testimonials-heading" className={styles.testimonialsHeading} ref={headingRef}>
            What Our Customers Say About Us
          </h2>
          <p className={styles.testimonialsSub} ref={subRef}>
            Read what our clients have to say about their experience and success with us.
          </p>
        </div>
      </div>

      <div
        className={cx(styles.testimonialsStage, isDragging && styles.isDragging)}
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Customer testimonials"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onPointerLeave={onPointerLeave}
      >
        <div className={styles.testimonialsDeck}>
          {testimonials.map(({ author, quote }, idx) => {
            const rel = continuousOffset(idx, active, total)
            const isActive = rel === 0
            const isVisibleSide = Math.abs(rel) === 1 || Math.abs(rel) === 2
            const bg = PASTEL_GRADIENTS[idx % PASTEL_GRADIENTS.length]

            return (
              <div
                key={author}
                className={cx(styles.testimonialSlot, isActive && styles.isActive)}
                aria-hidden={!isActive && !isVisibleSide}
                ref={el => {
                  slotRefs.current[idx] = el
                }}
              >
                <figure
                  className={styles.testimonialCard}
                  style={{ '--card-gradient': bg } as CSSProperties}
                  onClick={() => {
                    if (dragRef.current.suppressClick) return
                    if (!isActive && isVisibleSide) goToIndex(idx)
                  }}
                >
                  <div className={styles.testimonialCardTop}>
                    <span className={styles.testimonialQuoteIcon} aria-hidden="true">
                      <Quote size={18} strokeWidth={2.1} />
                    </span>
                  </div>

                  <blockquote className={styles.testimonialText}>{quote}</blockquote>

                  <figcaption className={styles.testimonialAuthor}>
                    <span className={styles.testimonialAvatar} aria-hidden="true">
                      {initialsOf(author)}
                    </span>
                    <span className={styles.testimonialName}>{author}</span>
                  </figcaption>
                </figure>
              </div>
            )
          })}
        </div>
      </div>

      <div className={styles.testimonialsControls}>
        <button
          type="button"
          className={styles.testimonialsNavBtn}
          onClick={() => stepBy(-1)}
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={20} strokeWidth={2.2} aria-hidden="true" />
        </button>

        <div className={styles.testimonialsTicks} role="tablist" aria-label="Choose a testimonial">
          {testimonials.map(({ author }, idx) => (
            <button
              key={author}
              type="button"
              role="tab"
              aria-selected={idx === active}
              aria-label={`Show testimonial from ${author}`}
              className={cx(styles.testimonialsTick, idx === active && styles.isActive)}
              onClick={() => goToIndex(idx)}
            />
          ))}
        </div>

        <button
          type="button"
          className={styles.testimonialsNavBtn}
          onClick={() => stepBy(1)}
          aria-label="Next testimonial"
        >
          <ChevronRight size={20} strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
