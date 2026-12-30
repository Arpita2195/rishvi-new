import { moveTo } from '@/shared/components/ui/Isometric'
import { Block, Flat, Front, Keyboard, Line, Parcel, Rack, Screen } from './parts'
import styles from './Stations.module.css'

// `data-act` is the one small part that may move for a moment: the hero leaves it still, the service cards play it

/** The width of a platform, in floor units. */
export const BLOCK = 7.4

/** Linnworks: the stock on its shelves, and the bench where labels are printed. */
export function Stock() {
  return (
    <>
      <Rack at={[0.5, 0.5]} />
      <Block at={[0.6, 4, 0]} size={[3.7, 1.7, 0.95]} tone="white" />
      <Block at={[0.9, 4.3, 0.95]} size={[1.2, 1, 0.7]} tone="navy" />
      <Front at={[1.1, 5.3, 1.05]} w={0.8} h={0.14} className={styles.whiteFill} />
      <Flat at={[1.15, 5.3, 1.04]} w={0.7} d={0.7} className={styles.whiteFill} />
      {[0, 0.16, 0.28, 0.44].map(x => (
        <Flat key={x} at={[1.24 + x, 5.42, 1.05]} w={0.08} d={0.4} className={styles.navyFill} />
      ))}
      <g data-act="lift">
        <Parcel at={[2.8, 4.4, 0.95]} s={0.95} />
      </g>
      <Parcel at={[5, 3.6, 0]} s={1.05} />
      <Parcel at={[5.1, 5, 0]} s={0.85} />
    </>
  )
}

/** Website Development: a web shop in its window, and the same shop on a phone. */
export function WebShop() {
  return (
    <>
      <Block at={[0.4, 0.8, 0]} size={[6.6, 2.4, 0.2]} tone="blueTint" />
      <Screen at={[0.7, 2.4, 0.4]} w={6} h={3.5}>
        <Front at={[0, 0, 3.05]} w={6} h={0.45} className={styles.violetTintFill} />
        {[0.2, 0.5, 0.8].map(x => (
          <Front key={x} at={[x, 0, 3.18]} w={0.17} h={0.19} className={styles.violetFill} />
        ))}
        <Front at={[1.4, 0, 3.15]} w={3.4} h={0.25} className={styles.whiteFill} />
        <Front at={[0.3, 0, 1.85]} w={5.4} h={1} className={styles.blueFill} />
        <Front at={[0.6, 0, 2.4]} w={2} h={0.2} className={styles.whiteFill} />
        <Front at={[0.6, 0, 2.05]} w={0.9} h={0.2} className={styles.violetFill} />
        {[0.3, 2.15, 4].map((x, i) => (
          <g key={x}>
            <Front at={[x, 0, 0.65]} w={1.7} h={1} className={i === 1 ? styles.blueTintFill : styles.violetTintFill} />
            <Front at={[x + 0.5, 0, 0.8]} w={0.7} h={0.6} className={styles.box} />
            <Front at={[x, 0, 0.35]} w={1} h={0.15} className={styles.violetTintFill} />
            <Front at={[x + 1.25, 0, 0.3]} w={0.45} h={0.22} className={styles.violetFill} />
          </g>
        ))}
      </Screen>
      <g data-act="lift">
        <Screen at={[4.9, 5.2, 0.2]} w={1.4} h={2.3} dark>
          <Front at={[0.05, 0, 0.05]} w={1.3} h={2.2} className={styles.glassFill} />
          <Front at={[0.15, 0, 1.3]} w={1.1} h={0.8} className={styles.blueFill} />
          <Front at={[0.15, 0, 0.7]} w={0.5} h={0.45} className={styles.box} />
          <Front at={[0.75, 0, 0.7]} w={0.5} h={0.45} className={styles.box} />
          <Front at={[0.15, 0, 0.2]} w={1.1} h={0.3} className={styles.violetFill} />
        </Screen>
      </g>
    </>
  )
}

const apps = [2.5, 1.7, 2.5, 1.3, 2, 0.9, 1.7, 0.8, 1.3] as const
const appTones = ['violet', 'blueTint', 'blue', 'white', 'violet', 'violetTint', 'blue', 'white', 'violet'] as const

/** Odoo: apps that fit together like building blocks. */
export function Apps() {
  return (
    <>
      <Block at={[0.4, 0.4, 0]} size={[6.6, 6.6, 0.25]} tone="violetTint" />
      {apps.map((h, i) => {
        const [x, y] = [0.75 + (i % 3) * 2.05, 0.75 + Math.floor(i / 3) * 2.05]
        return (
          <g key={i} data-act={i === apps.length - 1 ? 'lift' : undefined}>
            <Block at={[x, y, 0.25]} size={[1.8, 1.8, h]} tone={appTones[i] ?? 'white'} />
            <Flat at={[x + 0.5, y + 0.5, h + 0.26]} w={0.8} d={0.8} className={i % 2 ? styles.violetFill : styles.whiteFill} />
          </g>
        )
      })}
    </>
  )
}

/** Digital Marketing: the visitors go up. */
export function Growth() {
  return (
    <>
      <Block at={[0.4, 0.8, 0]} size={[6.6, 2.2, 0.2]} tone="violetTint" />
      <Screen at={[0.8, 2.3, 0.4]} w={5.8} h={3.2}>
        {[0.6, 1.3, 2, 2.7].map(z => (
          <Front key={z} at={[0.3, 0, z]} w={5.2} h={0.04} className={styles.violetTintFill} />
        ))}
        <Line points={[[0.4, 0, 0.7], [1.5, 0, 1.2], [2.5, 0, 1], [3.6, 0, 1.9], [4.5, 0, 1.7], [5.4, 0, 2.7]]} className={styles.graph} act="draw" />
      </Screen>
      {[0.5, 0.85, 1.2, 1.65, 2.1].map((h, i) => (
        <Block key={h} at={[0.8 + i * 1.2, 4.6, 0]} size={[0.85, 0.85, h]} tone={i % 2 ? 'blue' : 'violet'} />
      ))}
    </>
  )
}

const code = [
  [0.3, 1.5, 0], [0.7, 2.2, 1], [0.7, 1.3, 2], [1.1, 2.4, 0], [1.1, 1.6, 1], [0.7, 0.9, 2], [0.3, 0.6, 0],
] as const

/** Software Development: a laptop with code. */
export function Laptop() {
  const colours = [styles.violetTintFill, styles.blueFill, styles.violetFill]
  return (
    <>
      <Screen at={[0.8, 2.6, 0.3]} w={5.8} h={3.5} dark>
        <g data-act="lift">
          {code.map(([x, w, colour], i) => (
            <g key={i}>
              <Front at={[x, 0, 3 - i * 0.44]} w={w} h={0.2} className={colours[colour]} />
              {i % 2 === 1 && <Front at={[x + w + 0.2, 0, 3 - i * 0.44]} w={0.8} h={0.2} className={styles.violetTintFill} />}
            </g>
          ))}
        </g>
        <Front at={[4.2, 0, 0.3]} w={1.3} h={2.9} className={styles.keyDark} />
      </Screen>
      <Keyboard at={[0.65, 2.75]} w={6.1} dark />
    </>
  )
}

/** Power Automate: a line where the work moves on by itself. */
export function Automation() {
  return (
    <>
      <Block at={[0.6, 0.6, 0]} size={[3.4, 2, 2.2]} tone="violetTint" />
      <Front at={[0.9, 2.61, 0.9]} w={2.8} h={1} className={styles.navyFill} />
      {[1.2, 2.1, 3].map((x, i) => (
        <Front key={x} at={[x, 2.62, 1.2]} w={0.4} h={0.4} className={i === 1 ? styles.blueFill : styles.violetTintFill} />
      ))}
      <Line points={[[1.6, 2.62, 1.4], [2.1, 2.62, 1.4]]} className={styles.flow} />
      <Line points={[[2.5, 2.62, 1.4], [3, 2.62, 1.4]]} className={styles.flow} />
      <Block at={[0.4, 4.2, 0]} size={[6.6, 1.2, 0.5]} tone="navy" />
      {[0.8, 2.7, 4.6].map(x => (
        <Parcel key={x} at={[x, 4.4, 0.5]} s={0.82} />
      ))}
      <Block at={[5.1, 1.9, 0]} size={[1.2, 1.2, 0.5]} tone="blue" />
      <g transform={moveTo([5.7, 2.5, 0.5])}>
        <path className={styles.arm} d="M0 0V-50" />
        <g data-act="swing">
          <path className={styles.arm} d="M0 -50L-44 -72L-62 -26" />
          <circle className={styles.joint} cx="-44" cy="-72" r="5" />
        </g>
        <circle className={styles.joint} cy="-50" r="6" />
      </g>
    </>
  )
}

/** A chair beside a table; `back` puts its back on the right. */
const Chair = ({ at: [x, y], back }: { at: readonly [number, number]; back?: boolean }) => (
  <>
    {!back && <Block at={[x - 0.15, y, 0]} size={[0.15, 1, 1.5]} tone="blue" />}
    <Block at={[x, y, 0]} size={[0.9, 1, 0.6]} tone="blue" />
    {back && <Block at={[x + 0.9, y, 0]} size={[0.15, 1, 1.5]} tone="blue" />}
  </>
)

/** Business Consultation: a plan on the board, and the table where it is discussed. */
export function Consultation() {
  return (
    <>
      {[1.3, 5.7].map(x => (
        <Block key={x} at={[x, 1.6, 0]} size={[0.25, 0.25, 0.7]} tone="violet" />
      ))}
      <Screen at={[0.8, 2, 0.7]} w={5.8} h={3.1}>
        <Front at={[0.4, 0, 2.5]} w={1.9} h={0.24} className={styles.violetFill} />
        {[1.85, 1.2, 0.55].map((z, i) => (
          <g key={z}>
            <Line points={[[0.4, 0, z + 0.1], [0.58, 0, z - 0.05], [0.95, 0, z + 0.32]]} className={styles.graph} act="draw" />
            <Front at={[1.25, 0, z]} w={[1.5, 1.1, 1.35][i] ?? 1.2} h={0.2} className={styles.violetTintFill} />
          </g>
        ))}
        {[0.6, 1.05, 1.55].map((h, i) => (
          <Front key={h} at={[3.6 + i * 0.62, 0, 0.5]} w={0.42} h={h} className={i === 1 ? styles.blueFill : styles.violetFill} />
        ))}
      </Screen>
      <Chair at={[1, 4.6]} />
      <Block at={[2.5, 4.2, 0]} size={[2.5, 1.9, 1]} tone="white" />
      <Flat at={[3, 4.6, 1.01]} w={0.75} d={1} className={styles.violetTintFill} />
      <Flat at={[4, 4.7, 1.01]} w={0.6} d={0.8} className={styles.blueTintFill} />
      <Chair at={[5.5, 4.6]} back />
    </>
  )
}
