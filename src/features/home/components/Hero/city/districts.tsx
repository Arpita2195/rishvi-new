import { Face, moveTo, toPixels } from '@/shared/components/ui/Isometric'
import { Awning, Block, Building, Flat, Front, Home, Parcel, Person, Side, Tree } from './parts'
import { CORNER, MARK_CENTRE, MARK_OUTLINE, MARK_SIZE, PETAL } from './mark'
import styles from './City.module.css'

/** The width of a block of the city, in floor units; a road runs round it. */
export const BLOCK = 7.4

/** How wide the mark lies on its square; its petals point to the four corners. */
const MARK_WIDTH = 9.6

/** Lays the mark flat on the square, `z` units up. */
const lay = (z: number) => {
  const k = (MARK_WIDTH / MARK_SIZE) * 30
  const { x, y } = toPixels([(BLOCK - MARK_WIDTH) / 2, (BLOCK - MARK_WIDTH) / 2, z])
  const m = (n: number) => n.toFixed(5)
  return `translate(${x.toFixed(1)} ${y.toFixed(1)}) matrix(${m(0.866 * k)} ${m(0.5 * k)} ${m(-0.866 * k)} ${m(0.5 * k)} 0 0) rotate(-45 ${MARK_CENTRE} ${MARK_CENTRE})`
}

const turned = (turn: number) => `rotate(${turn} ${MARK_CENTRE} ${MARK_CENTRE})`

/** The square in the middle of the city: the Rishvi mark, with water in its petals. */
export function Plaza() {
  return (
    <>
      <g transform={lay(0.02)}>
        {[0, 90, 180, 270].map(turn => (
          <g key={turn} transform={turned(turn)}>
            <path className={styles.water} d={PETAL} />
            <path className={styles.lawn} d={CORNER} />
          </g>
        ))}
      </g>
      {[0, 0.07, 0.14].map(z => (
        <path key={z} className={styles.markSide} d={MARK_OUTLINE} transform={lay(z)} />
      ))}
      <path d={MARK_OUTLINE} transform={lay(0.21)} fill="url(#city-mark)" />
      <g transform={moveTo([BLOCK / 2, BLOCK / 2])}>
        <g className={styles.fountain}>
          <path className={styles.jet} d="M0 -4C-3 -46 -30 -50 -34 -14M0 -4C3 -46 30 -50 34 -14M0 -4C-1 -58 -13 -60 -15 -6M0 -4C1 -58 13 -60 15 -6M0 -4V-60" />
        </g>
      </g>
      <Tree at={[3.7, 0.5]} />
      <Tree at={[0.5, 3.7]} />
      <Tree at={[6.95, 3.7]} />
      <Tree at={[3.7, 6.95]} />
      <Person at={[1.9, 6.7]} coat="blue" />
      <Person at={[2.3, 6.9]} coat="violet" />
      <Person at={[6.8, 1.9]} coat="navy" />
    </>
  )
}

/** Linnworks: the warehouse with its docks. */
export function Warehouse() {
  return (
    <>
      <Block at={[0.3, 0.3, 0]} size={[6.8, 4.1, 2.7]} tone="white" />
      <Block at={[0.2, 0.2, 2.7]} size={[7, 4.3, 0.3]} tone="violet" />
      {[0.8, 2.9, 5].map(x => (
        <Block key={x} at={[x, 1, 3]} size={[1.4, 2.6, 0.22]} tone="glass" />
      ))}
      <Front at={[0.3, 4.41, 2.05]} w={6.8} h={0.35} className={styles.violetFill} />
      {[0.7, 2.85, 5].map((x, i) => (
        <g key={x}>
          <Front at={[x, 4.41, 0]} w={1.7} h={1.75} className={styles.navyFill} />
          <Front at={[x + 0.12, 4.42, 0]} w={1.46} h={1.6} className={styles.paneLit} />
          <Front at={[x + 0.25, 4.43, 0]} w={0.55} h={0.5} className={styles.box} />
          <Front at={[x + 0.85, 4.43, 0]} w={0.55} h={[0.8, 0.5, 0.95][i] ?? 0.5} className={styles.box} />
        </g>
      ))}
      <Side at={[7.11, 0.8, 0.5]} d={3.1} h={1.2} className={styles.blueTintFill} />
      <Parcel at={[0.6, 5.2, 0]} />
      <Parcel at={[1.6, 5.4, 0]} s={0.65} />
      <Parcel at={[0.75, 5.25, 0.7]} s={0.6} />
      <Block at={[3, 5.6, 0]} size={[3.8, 0.9, 0.35]} tone="navy" />
      {[3.2, 4.4, 5.6].map(x => (
        <Parcel key={x} at={[x, 5.72, 0.35]} s={0.62} />
      ))}
      <Person at={[2.6, 6.5]} coat="blue" />
      <Tree at={[0.5, 6.9]} />
    </>
  )
}

/** Website Development: a street of shops. */
export function ShopStreet() {
  return (
    <>
      <Building at={[0.3, 0.3]} size={[6.8, 2.7, 3.1]} roof="blue" panes={[7, 3]} />
      {[0.4, 2.7, 5].map((x, i) => (
        <g key={x}>
          <Block at={[x, 3.2, 0]} size={[2, 1.9, 1.8]} tone={i === 1 ? 'violetTint' : 'white'} />
          <Front at={[x + 0.2, 5.11, 0.3]} w={1} h={0.95} className={styles.paneLit} />
          <Front at={[x + 1.35, 5.11, 0]} w={0.45} h={1.25} className={styles.navyFill} />
          <Awning at={[x - 0.05, 5.1, 1.4]} w={2.1} blue={i === 1} />
        </g>
      ))}
      <Person at={[2.4, 6.6]} coat="violet" />
      <Person at={[4.9, 6.7]} coat="navy" />
      <Tree at={[6.9, 6.8]} />
    </>
  )
}

/** Odoo: building blocks that fit together. */
export function Modules() {
  return (
    <>
      <Building at={[1.6, 0.5]} size={[4.2, 3, 3]} tone="blueTint" roof="blue" panes={[4, 3]} />
      <Building at={[0.6, 3.9]} size={[2.8, 2.5, 1.7]} tone="violetTint" roof="violet" panes={[3, 3]} />
      <Building at={[3.9, 3.9]} size={[2.9, 2.5, 1.1]} roof="blue" panes={[3, 3]} />
      <Tree at={[7.1, 7]} />
      <Tree at={[0.4, 7]} />
    </>
  )
}

/** E-Invoicing: the office with columns. */
export function InvoiceOffice() {
  return (
    <>
      <Block at={[0.4, 0.4, 0]} size={[6.6, 5.6, 0.3]} tone="violetTint" />
      <Block at={[0.7, 0.7, 0.3]} size={[6, 4.9, 0.25]} tone="white" />
      <Block at={[1, 1, 0.55]} size={[5.4, 3.5, 2.2]} tone="blueTint" />
      <Front at={[3.1, 4.51, 0.55]} w={1.2} h={1.7} className={styles.navyFill} />
      {[1, 2.05, 4.9, 5.95].map(x => (
        <Block key={x} at={[x, 4.9, 0.55]} size={[0.42, 0.42, 2.2]} tone="white" />
      ))}
      <Block at={[0.75, 0.75, 2.75]} size={[5.9, 4.8, 0.45]} tone="violet" />
      <Person at={[3.8, 6.7]} coat="blue" />
      <Tree at={[0.6, 6.9]} />
      <Tree at={[7, 6.7]} />
    </>
  )
}

/** Linnworks AI Agent: the lab with its glass roof. */
export function Lab() {
  return (
    <>
      <Building at={[0.5, 0.5]} size={[6.4, 5, 1.6]} roof="violetTint" panes={[6, 5]} />
      <Block at={[1.1, 1.1, 1.82]} size={[5.2, 3.8, 0.12]} tone="blueTint" />
      <Person at={[2, 6.5]} coat="violet" />
      <Person at={[2.5, 6.7]} coat="navy" />
      <Tree at={[6.8, 6.6]} />
    </>
  )
}

/** Digital Marketing: an office with a screen on its front that counts visitors. */
export function MediaTower() {
  return (
    <>
      <Building at={[1.8, 0.6]} size={[4, 3.1, 3.2]} tone="violetTint" roof="violet" panes={[4, 3]} />
      <Front at={[2.3, 3.71, 0.5]} w={3} h={2.2} className={styles.navyFill} />
      {[0.6, 1.05, 0.8, 1.4, 1.75].map((h, i) => (
        <Front key={h} at={[2.5 + i * 0.54, 3.72, 0.65]} w={0.4} h={h} className={i % 2 ? styles.blueFill : styles.violetTintFill} />
      ))}
      <Building at={[0.5, 4.5]} size={[2.8, 2, 1.1]} roof="blue" panes={[3, 2]} />
      <Tree at={[4.6, 6.6]} />
      <Tree at={[6.6, 6.2]} big />
    </>
  )
}

/** Software Development: an office with code on its wall. */
export function CodeTower() {
  return (
    <>
      <Building at={[1.2, 0.5]} size={[4.8, 3.2, 2.6]} roof="violet" panes={[5, 3]} />
      <Front at={[1.8, 3.71, 0.4]} w={3.6} h={1.9} className={styles.navyFill} />
      {[1.8, 1.1, 2.2].map((w, i) => (
        <Front key={w} at={[2.1 + (i % 2) * 0.35, 3.72, 1.75 - i * 0.5]} w={w} h={0.22} className={i % 2 ? styles.blueTintFill : styles.violetTintFill} />
      ))}
      <Building at={[0.8, 4.8]} size={[5.8, 1.8, 1]} tone="blueTint" roof="violetTint" panes={[6, 2]} />
    </>
  )
}

/** Power Automate: machines that pass the work on by themselves. */
export function Works() {
  return (
    <>
      <Building at={[0.4, 0.4]} size={[6.6, 2.6, 2.2]} tone="violetTint" roof="violet" panes={[6, 3]} />
      {[4.6, 5.8].map(x => (
        <Block key={x} at={[x, 0.8, 2.4]} size={[0.8, 0.8, 1.2]} tone="blue" />
      ))}
      <Block at={[0.5, 4.2, 0]} size={[6.4, 1.1, 0.5]} tone="navy" />
      {[0.8, 2.7, 4.6].map(x => (
        <Parcel key={x} at={[x, 4.35, 0.5]} s={0.78} />
      ))}
      <g transform={moveTo([5.6, 3.6, 0])}>
        <path className={styles.arm} d="M0 0V-46L-34 -70L-46 -40" />
        <circle className={styles.joint} cy="-46" r="6" />
        <circle className={styles.joint} cx="-34" cy="-70" r="5" />
      </g>
      <Tree at={[1, 6.7]} />
      <Tree at={[5.8, 6.7]} />
    </>
  )
}

/** Where the customers live. */
export function Homes({ flip }: { flip?: boolean }) {
  return (
    <>
      <Home at={[0.7, 0.6]} blue={flip} />
      <Home at={[4.3, 0.8]} blue={!flip} />
      <Tree at={[3.5, 2.4]} big />
      <Home at={[0.8, 4.2]} blue={!flip} />
      <Home at={[4.4, 4.3]} blue={flip} />
      <Parcel at={[3.2, 6.2, 0]} s={0.6} />
      <Tree at={[3.6, 4.6]} />
      <Tree at={[7, 3.4]} />
      <Tree at={[0.4, 7]} />
    </>
  )
}

/** Trees round a pond. */
export function Park() {
  return (
    <>
      <Flat at={[0.2, 0.2, 0.01]} w={7} d={7} className={styles.lawn} />
      <Face className={styles.water} points={[[2, 1.6], [4.6, 1.2], [6, 2.6], [5.6, 5], [3.4, 5.8], [1.6, 4.2]]} />
      {([[1, 1], [6.4, 1.2], [1.1, 3], [6.7, 4.2], [1.3, 6.2], [4.4, 6.7], [6.5, 6.5]] as const).map(([x, y], i) => (
        <Tree key={i} at={[x, y]} big={i % 2 === 0} />
      ))}
      <Person at={[3, 6.5]} coat="violet" />
    </>
  )
}
