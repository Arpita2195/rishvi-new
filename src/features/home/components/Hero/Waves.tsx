import styles from './Hero.module.css'

const LINES = Array.from({ length: 20 }, (_, line) => line)

/** Fine lines that rise to both sides behind the picture. */
export const Waves = () => (
  <svg className={styles.waves} viewBox="0 0 1500 400" preserveAspectRatio="none" aria-hidden="true">
    {LINES.map(n => (
      <g key={n} opacity={0.3 + n * 0.02}>
        <path className={styles.blue} d={`M0 ${130 + n * 9}C180 ${70 + n * 11} 340 ${120 + n * 9} 760 ${270 + n * 3}`} />
        <path className={styles.magenta} d={`M740 ${290 + n * 3}C980 ${200 + n * 7} 1180 ${-60 + n * 17} 1500 ${90 + n * 13}`} />
      </g>
    ))}
  </svg>
)
