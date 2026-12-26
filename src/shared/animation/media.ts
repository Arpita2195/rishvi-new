/** Media queries for gsap.matchMedia(). Animations run only when motion is allowed. */
export const media = {
  motion: '(prefers-reduced-motion: no-preference)',
  /** The hero is only pinned where it fills the screen (Hero.module.css, 900px) */
  heroPin: '(prefers-reduced-motion: no-preference) and (min-width: 901px)',
  finePointer: '(hover: hover) and (pointer: fine)',
} as const
