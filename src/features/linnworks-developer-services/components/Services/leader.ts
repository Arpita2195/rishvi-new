export interface Pixel {
  x: number
  y: number
}

/** The middle column of the section in SVG pixels: from -EDGE to EDGE. */
export const EDGE = 210

/** The line from a service's icon to its block: straight out, down or up at the bend, then straight in. */
export function leaderPath(from: Pixel, bend: number, to: Pixel): string {
  const start = from.x + Math.sign(to.x - from.x) * 12
  return `M${from.x.toFixed(1)} ${from.y.toFixed(1)}H${start.toFixed(1)}L${bend} ${to.y.toFixed(1)}H${to.x.toFixed(1)}`
}
