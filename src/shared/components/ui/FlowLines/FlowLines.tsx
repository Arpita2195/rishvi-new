const LINES = 15

/** Thin curves in one long wave: wide apart at both sides, close together behind the title. */
const waves = Array.from({ length: LINES }, (_, i) => {
  const offset = i - (LINES - 1) / 2
  const left = 170 + offset * 30
  const middle = 140 + offset * 5
  const right = 110 + offset * 30
  return {
    d: `M 0 ${left} C 300 ${left - 130} 480 ${middle + 80} 800 ${middle} S 1300 ${right + 130} 1600 ${right}`,
    // White in the middle, towards blue above and violet below
    stroke: `color-mix(in srgb, ${offset < 0 ? 'var(--blue)' : 'var(--violet)'} ${Math.abs(offset) * 7}%, #fff)`,
  }
})

/** Fine flowing lines behind a title. The section places them, fades them out and lets them drift. */
export function FlowLines({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1600 280" preserveAspectRatio="none" aria-hidden="true">
      {waves.map(({ d, stroke }) => (
        <path key={d} d={d} style={{ stroke }} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  )
}
