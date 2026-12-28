// Geometry of the testimonial fan: where each card sits for a given carousel position.

export function wrapIndex(n: number, total: number) {
  return ((Math.round(n) % total) + total) % total
}

export function continuousOffset(index: number, pos: number, total: number) {
  let rel = (((index - pos) % total) + total) % total
  if (rel > total / 2) rel -= total
  return rel
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

export function computeFanPose(rel: number, stageWidth: number, hoverX: number, hoverY: number) {
  const abs = Math.abs(rel)
  const compact = stageWidth < 640
  const tablet = stageWidth >= 640 && stageWidth < 1024

  // Slightly tighter horizontal spacing than card width creates natural overlap
  const unitX = compact ? Math.min(245, stageWidth * 0.64) : tablet ? 265 : Math.min(312, stageWidth * 0.245)

  // Slight compression on the outer tier for a wide circular fan silhouette
  const x = rel * unitX * (1 - Math.min(abs, 2.5) * 0.045)
  const dropBase = compact ? 22 : tablet ? 28 : 30
  const y = abs * abs * dropBase * 0.88

  const rotZ = rel * (compact ? 7 : 9.5)
  const rotY = -rel * (compact ? 8 : 11)
  const scale = Math.max(0.7, 1 - abs * (compact ? 0.11 : 0.095))
  const z = -abs * abs * 36

  // Fade out smoothly before crossing the invisible ±3 seam at the back
  const fadeStart = compact ? 1.15 : 1.75
  const fadeEnd = compact ? 2.15 : 2.65
  const opacity = 1 - smoothstep(fadeStart, fadeEnd, abs)

  // Subtle cursor-follow 3D tilt (strongest on the active center card)
  const centerWeight = Math.max(0, 1 - abs)
  const tiltY = hoverX * 4.5 * centerWeight
  const tiltX = -hoverY * 3.5 * centerWeight
  const parallaxX = -hoverX * 10 * (0.4 + centerWeight * 0.6)

  const zIndex = Math.round(20 - abs * 4)

  return {
    x: x + parallaxX,
    y,
    z,
    rotationZ: rotZ,
    rotationY: rotY + tiltY,
    rotationX: tiltX,
    scale,
    opacity,
    zIndex,
  }
}
