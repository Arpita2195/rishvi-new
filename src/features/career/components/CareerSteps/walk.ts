/**
 * The walking figure, as plain geometry. One unit is one pixel; the ground under the
 * figure is at y = 0 and up is negative. No DOM here, so the server can draw it too.
 */

export interface Spot {
  x: number
  y: number
}

/** A foot: where its ankle is, and how far the shoe is tipped (degrees, toe down is positive). */
export interface Foot extends Spot {
  tilt: number
}

export interface Pose {
  /** The leg and arm on the viewer's side, then the ones behind the body. */
  nearLeg: string
  farLeg: string
  nearShoe: string
  farShoe: string
  nearArm: string
  farArm: string
  nearHand: string
  farHand: string
  body: string
}

const HIP = 47
const THIGH = 22.5
const SHIN = 22.5
const ANKLE = 4.5
const SHOULDER = { x: -1, y: -78 }
const UPPER_ARM = 15
const FOREARM = 14

const n = (value: number) => value.toFixed(2)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))
const smooth = (t: number) => t * t * (3 - 2 * t)
const radians = (degrees: number) => (degrees * Math.PI) / 180

/** Bends a leg so that it reaches from the hip to the ankle, knee forwards. */
function leg(hip: Spot, foot: Foot) {
  let dx = foot.x - hip.x
  let dy = foot.y - ANKLE - hip.y
  const longest = THIGH + SHIN - 0.4
  let length = Math.hypot(dx, dy)
  let tilt = foot.tilt
  if (length > longest) {
    // Out of reach: the heel comes off the ground and the ankle follows the hip.
    tilt = Math.max(tilt, Math.min(48, (length - longest) * 5))
    dx *= longest / length
    dy *= longest / length
    length = longest
  }
  const ankle = { x: hip.x + dx, y: hip.y + dy }
  const angle = Math.atan2(dy, dx)
  const bend = Math.acos(clamp((THIGH ** 2 + length ** 2 - SHIN ** 2) / (2 * THIGH * length), -1, 1))
  const knee = { x: hip.x + Math.cos(angle - bend) * THIGH, y: hip.y + Math.sin(angle - bend) * THIGH }
  return {
    path: `M${n(hip.x)} ${n(hip.y)}L${n(knee.x)} ${n(knee.y)}L${n(ankle.x)} ${n(ankle.y)}`,
    shoe: `translate(${n(ankle.x)} ${n(ankle.y)}) rotate(${n(tilt)})`,
  }
}

/** An arm hanging from the shoulder; a positive swing is forwards. */
function arm(bob: number, swing: number) {
  const shoulder = { x: SHOULDER.x, y: SHOULDER.y + bob }
  const upper = radians(90 - swing)
  const lower = radians(90 - swing - 18 - Math.max(0, swing) * 0.7)
  const elbow = {
    x: shoulder.x + Math.cos(upper) * UPPER_ARM,
    y: shoulder.y + Math.sin(upper) * UPPER_ARM,
  }
  const hand = { x: elbow.x + Math.cos(lower) * FOREARM, y: elbow.y + Math.sin(lower) * FOREARM }
  return {
    path: `M${n(shoulder.x)} ${n(shoulder.y)}L${n(elbow.x)} ${n(elbow.y)}L${n(hand.x)} ${n(hand.y)}`,
    hand: `translate(${n(hand.x)} ${n(hand.y)})`,
  }
}

/** Builds the figure from its two feet, measured from the ground under the body. */
export function buildPose(near: Foot, far: Foot): Pose {
  const spread = Math.abs(near.x - far.x)
  // The body sinks a little when the feet are far apart, and leans into a climb.
  const bob = Math.min(3, (spread / 34) ** 2 * 2.6)
  const climb = clamp(Math.abs(near.y - far.y) / 14)
  const hip = { x: 0, y: -HIP - ANKLE + 4 + bob }
  const swing = clamp((far.x - near.x) / 34, -1, 1) * 26
  const nearLeg = leg(hip, near)
  const farLeg = leg({ x: hip.x + 1.5, y: hip.y }, far)
  const nearArm = arm(bob, swing)
  const farArm = arm(bob, -swing)
  return {
    nearLeg: nearLeg.path,
    farLeg: farLeg.path,
    nearShoe: nearLeg.shoe,
    farShoe: farLeg.shoe,
    nearArm: nearArm.path,
    farArm: farArm.path,
    nearHand: nearArm.hand,
    farHand: farArm.hand,
    body: `translate(0 ${n(bob)}) rotate(${n(1.5 + climb * 3)} 0 ${-HIP})`,
  }
}

export const standing = buildPose({ x: 4, y: 0, tilt: 0 }, { x: -5, y: 0, tilt: 0 })

/** The part of a beat for which a foot stays down before and after the body passes it. */
const STANCE = 0.6

/**
 * Where a foot is at a moment of the walk. Beats count footsteps: the body is above
 * footstep number b at beat b, and the feet take turns.
 */
function footAt(beat: number, first: 0 | 1, footstep: (index: number) => Spot): Foot {
  // The last footstep of this foot that is down, or that it has just left.
  const index = first + 2 * Math.floor((beat + STANCE - first) / 2)
  const from = footstep(index)
  const t = (beat - index - STANCE) / (2 - 2 * STANCE)
  if (t <= 0) return { ...from, tilt: 0 }

  const to = footstep(index + 2)
  const height = lerp(from.y, to.y, to.y < from.y ? smooth(clamp(t * 1.5)) : smooth(clamp(t * 1.5 - 0.5)))
  return {
    x: lerp(from.x, to.x, smooth(t)),
    y: height - Math.sin(t * Math.PI) * 6,
    tilt: t < 0.5 ? lerp(38, 5, t * 2) : lerp(5, -12, (t - 0.5) * 2) * (t > 0.9 ? (1 - t) * 10 : 1),
  }
}

/** The figure at a moment of the walk, seen from the ground under its body. */
export function walkingPose(beat: number, body: Spot, footstep: (index: number) => Spot): Pose {
  const local = (foot: Foot): Foot => ({ x: foot.x - body.x, y: foot.y - body.y, tilt: foot.tilt })
  return buildPose(local(footAt(beat, 0, footstep)), local(footAt(beat, 1, footstep)))
}
