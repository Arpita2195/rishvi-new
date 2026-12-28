import { Awning, Block, Drop, Floor, Front, Side, toPath } from './iso'
import { drawingStyles as styles } from '@/shared/components/ui/FlatDrawing'

const shelves = [0.3, 1.75, 3.2, 4.65]
const goods = ['violet', 'blue', 'violetTint', 'blueTint', 'blue', 'violet', 'blueTint', 'violetTint', 'violet', 'blueTint', 'blue', 'violet', 'violetTint', 'blue', 'violet', 'blueTint'] as const

function Shop({ x, y, blue, at }: { x: number; y: number; blue?: boolean; at: number }) {
  return (
    <Drop at={at} from={-26}>
      <Block at={[x, y, 0]} size={[2.5, 1.7, 2]} tone="white" />
      <Side at={[x + 2.5, y + 0.4, 0.7]} d={0.9} h={0.8} className={styles.glass} />
      <Front at={[x + 0.25, y + 1.7, 0.45]} w={1.05} h={0.9} className={styles.glass} />
      <Front at={[x + 1.55, y + 1.7, 0]} w={0.65} h={1.35} className={blue ? styles.blueDark : styles.violetDark} />
      <Awning at={[x - 0.1, y + 1.7, 1.6]} w={2.7} d={0.7} h={0.5} blue={blue} />
      <Block at={[x + 0.5, y + 1.3, 2]} size={[1.5, 0.2, 0.55]} tone={blue ? 'blue' : 'violet'} />
    </Drop>
  )
}

/** One large catalogue feeds three shops. */
export function MagentoScene() {
  const routes = [
    [[3.2, 2.4], [3.2, 4.4], [1.6, 4.4], [1.6, 8.2]],
    [[5.5, 2.4], [5.5, 8.2]],
    [[7.8, 2.4], [7.8, 4.4], [9.4, 4.4], [9.4, 8.2]],
  ] as const
  return (
    <svg className={styles.drawing} viewBox="-290 -170 590 515" focusable="false">
      <Floor size={[11, 10.6]} />
      <Block at={[2, 0.7, 0]} size={[7, 1.5, 6.3]} tone="navy" />
      {shelves.map(z => (
        <Front key={z} at={[2.25, 2.2, z]} w={6.5} h={1.2} className={styles.light} />
      ))}
      {goods.map((tone, i) => {
        const x = 2.55 + (i % 4) * 1.6
        const z = shelves[3 - Math.floor(i / 4)] ?? 0
        return (
          <g key={i} data-build="pop" data-at={(0.02 + i * 0.02).toFixed(2)} data-span="0.1">
            <Front at={[x, 2.2, z + 0.12]} w={1.25} h={0.94} className={styles[tone]} />
            <Front at={[x + 0.2, 2.2, z + 0.28]} w={0.7} h={0.14} className={styles.white} />
          </g>
        )
      })}

      {routes.map((route, i) => (
        <path
          key={i}
          className={i === 1 ? styles.lineBlue : styles.line}
          d={toPath(route.map(([x, y]) => [x, y, 0] as const))}
          pathLength={1}
          data-build="draw"
          data-at={0.4 + i * 0.08}
          data-span="0.24"
        />
      ))}
      {routes.map(([[x]], i) => (
        <Drop key={i} at={0.4 + i * 0.08} from={-14}>
          <Block at={[x - 0.4, 3, 0]} size={[0.8, 0.8, 0.65]} tone={i === 1 ? 'blueTint' : 'violetTint'} />
        </Drop>
      ))}
      <Shop x={0.35} y={7} at={0.58} />
      <Shop x={4.2} y={7} at={0.68} blue />
      <Shop x={8.05} y={7} at={0.78} />
    </svg>
  )
}
