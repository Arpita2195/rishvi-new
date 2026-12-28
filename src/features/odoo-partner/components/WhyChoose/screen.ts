/** The wall screen has six panels, one for each point of the list, in the same order. */
export const PANEL = { width: 114, height: 112 }

export const panels = Array.from({ length: 6 }, (_, i) => ({
  x: 206 + (i % 3) * 124,
  y: 32 + Math.floor(i / 3) * 122,
}))

/** Where the consultant's arm starts. */
export const shoulder = { x: 108, y: 208 }

/** The angle of the arm, in degrees, when it points at a panel. The lower row is almost level, so it gets a little help. */
export const armAngles = panels.map(({ x, y }, i) => {
  const angle = (Math.atan2(y + PANEL.height / 2 - shoulder.y, x + PANEL.width / 2 - shoulder.x) * 180) / Math.PI
  return Math.round(i < 3 ? angle : 10 - (i - 3) * 5)
})
