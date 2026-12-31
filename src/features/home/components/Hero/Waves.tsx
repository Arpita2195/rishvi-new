import styles from './Hero.module.css'

const LINES = 22

/** Between the highest line (n = 0) and the lowest. */
const between = (n: number, high: number, low: number) => Math.round(high + ((low - high) * n) / (LINES - 1))

/** Long, calm lines that meet in the middle and open to both sides behind the picture. */
export const Waves = () => (
  <svg className={styles.waves} viewBox="0 0 1500 310" preserveAspectRatio="none" aria-hidden="true">
    <linearGradient id="hero-waves" gradientUnits="userSpaceOnUse" x2="1500">
      <stop className={styles.blue} />
      <stop className={styles.violet} offset="0.5" />
      <stop className={styles.magenta} offset="0.85" />
    </linearGradient>
    {Array.from({ length: LINES }, (_, n) => (
      <path
        key={n}
        opacity={0.25 + n * 0.025}
        d={`M0 ${between(n, 115, 255)}C260 ${between(n, 20, 285)} 480 ${between(n, 185, 236)} 790 ${between(n, 205, 234)}S1190 ${between(n, -140, 390)} 1500 ${between(n, 55, 240)}`}
      />
    ))}
  </svg>
)
