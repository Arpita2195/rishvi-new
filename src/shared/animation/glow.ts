import { gsap } from './gsap'

/**
 * Lets the soft light inside each card (data-motion="glow") trail a little behind the mouse.
 * CSS :hover shows and hides it, so it can never stay on. Returns a function that stops it.
 */
export function followMouse(cards: HTMLElement[], glows: HTMLElement[]) {
  const listeners = new AbortController()

  cards.forEach((card, i) => {
    const glow = glows[i]
    const moveX = gsap.quickTo(glow, 'x', { duration: 0.5, ease: 'power3' })
    const moveY = gsap.quickTo(glow, 'y', { duration: 0.5, ease: 'power3' })
    const follow = (event: PointerEvent, entering: boolean) => {
      const box = card.getBoundingClientRect()
      const x = event.clientX - box.left
      const y = event.clientY - box.top
      // On entering it starts under the mouse instead of flying in from its last place
      if (entering) {
        moveX(x, x)
        moveY(y, y)
      } else {
        moveX(x)
        moveY(y)
      }
    }
    const { signal } = listeners
    card.addEventListener('pointerenter', event => follow(event, true), { signal })
    card.addEventListener('pointermove', event => follow(event, false), { signal })
  })

  return () => listeners.abort()
}
