/** The road waves gently: one wave per column, highest at the station in the middle of the column. */
export const ROAD = { columns: 4, height: 52, column: 300 } as const

const MIDDLE = 26
const WAVE = 11

/** Height of the road at a place along it, counted in columns. */
export const roadY = (column: number) => MIDDLE - WAVE * Math.cos(2 * Math.PI * (column - 0.5))

const STEPS = 24

export const roadPath = Array.from({ length: ROAD.columns * STEPS + 1 }, (_, i) => {
  const column = i / STEPS
  return `${i ? 'L' : 'M'}${(column * ROAD.column).toFixed(1)} ${roadY(column).toFixed(2)}`
}).join('')
