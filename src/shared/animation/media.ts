/** Media queries for gsap.matchMedia(). Animations run only when motion is allowed. */
export const media = {
  motion: '(prefers-reduced-motion: no-preference)',
  finePointer: '(hover: hover) and (pointer: fine)',
} as const
