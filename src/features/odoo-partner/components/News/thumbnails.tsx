import type { ReactNode } from 'react'
import styles from './thumbnails.module.css'

/** The pale disc behind every thumbnail drawing, as in the homepage news. */
function Disc({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 140 140" aria-hidden="true" focusable="false">
      <circle className={styles.disc} cx="70" cy="70" r="66" />
      {children}
    </svg>
  )
}

/** A production line with its machine. */
export function Making() {
  return (
    <Disc>
      <rect className={styles.white} x="34" y="28" width="72" height="42" rx="7" />
      <path className={styles.violet} d="M34 35A7 7 0 0 1 41 28H99A7 7 0 0 1 106 35V40H34Z" />
      <path className={styles.blueLine} d="M43 60L55 52L66 57L78 47" />
      <circle className={styles.blueRing} cx="92" cy="55" r="7" />
      <path className={styles.navyLine} d="M56 70V80M84 70V80" />
      <rect className={styles.navy} x="16" y="98" width="108" height="12" rx="6" />
      {[26, 48, 70, 92, 114].map(x => (
        <circle key={x} className={styles.white} cx={x} cy="104" r="2.800" />
      ))}
      <rect className={styles.blue} x="26" y="80" width="18" height="18" rx="3" />
      <rect className={styles.violet} x="61" y="80" width="18" height="18" rx="3" />
      <rect className={styles.blue} x="96" y="80" width="18" height="18" rx="3" />
    </Disc>
  )
}

/** Leads go through the funnel and come out as an e-mail. */
export function Funnel() {
  return (
    <Disc>
      <path className={styles.violet} d="M30 34H110L98 52H42Z" />
      <path className={styles.blue} d="M44 55H96L86 72H54Z" />
      <path className={styles.violetTint} d="M56 75H84L78 90H62Z" />
      {[46, 70, 94].map(x => (
        <circle key={x} className={styles.white} cx={x} cy="22" r="6" />
      ))}
      <rect className={styles.white} x="48" y="95" width="44" height="28" rx="5" />
      <path className={styles.blueLine} d="M52 100L70 112L88 100" />
    </Disc>
  )
}

/** A report with bars, a line and a share. */
export function Analytics() {
  return (
    <Disc>
      <rect className={styles.white} x="22" y="34" width="70" height="66" rx="7" />
      <path className={styles.violet} d="M22 41A7 7 0 0 1 29 34H85A7 7 0 0 1 92 41V46H22Z" />
      {[14, 22, 18, 32].map((height, i) => (
        <rect key={height} className={i % 2 ? styles.violet : styles.blue} x={31 + i * 14} y={92 - height} width="9" height={height} rx="2" />
      ))}
      <circle className={styles.white} cx="104" cy="66" r="19" />
      <circle className={styles.violetTint} cx="104" cy="66" r="14" />
      <path className={styles.violet} d="M104 66V52A14 14 0 0 1 116 73Z" />
      <rect className={styles.white} x="72" y="98" width="46" height="20" rx="5" />
      <path className={styles.blueLine} d="M79 111L88 105L97 109L110 103" />
    </Disc>
  )
}
