import { people, Person } from '@/shared/components/ui/People'
import styles from './PlanScene.module.css'

/** The six steps of the plan; one for each point next to the drawing. */
const steps = [
  { x: 104, y: 134 },
  { x: 182, y: 92 },
  { x: 260, y: 130 },
  { x: 338, y: 84 },
  { x: 416, y: 118 },
  { x: 494, y: 72 },
]

const route = steps
  .map(({ x, y }, i) => (i ? `C${x - 39} ${steps[i - 1].y} ${x - 39} ${y} ${x} ${y}` : `M${x} ${y}`))
  .join('')

/** Three people in front of their plan. Its steps are ticked off one after the other. */
export function PlanScene() {
  return (
    <svg className={styles.scene} viewBox="0 0 600 430" focusable="false">
      <defs>
        <linearGradient id="plan-route" gradientUnits="userSpaceOnUse" x1="104" y1="0" x2="494" y2="0">
          <stop className={styles.from} />
          <stop className={styles.to} offset="1" />
        </linearGradient>
      </defs>
      <circle className={styles.disc} cx="300" cy="226" r="200" />
      <ellipse className={styles.floor} cx="300" cy="422" rx="236" ry="8" />

      <rect className={styles.board} x="54" y="14" width="492" height="172" rx="16" />
      <path className={styles.title} d="M82 40H176M82 54H138" />
      <path className={styles.routeBack} d={route} />
      <path className={styles.route} d={route} pathLength={1} data-build="draw" data-at="0.05" data-span="0.8" />
      {steps.map(({ x, y }, i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle className={styles.step} r="15" />
          <g data-build="pop" data-at={(0.05 + i * 0.15).toFixed(2)} data-span="0.14">
            <circle className={i % 2 ? styles.doneViolet : styles.done} r="17" />
            <path className={styles.tick} d="M-7 0.500L-2 5.500L7.500 -5" />
          </g>
        </g>
      ))}

      <g transform="translate(136 256) scale(1.06)">
        <Person look={people.noah} />
      </g>
      <g transform="translate(464 256) scale(1.06)">
        <Person look={people.sam} />
      </g>
      <g transform="translate(300 262) scale(1.06)">
        <Person look={people.maya} />
      </g>

      <path className={styles.leg} d="M96 384L86 420M504 384L514 420" />
      <rect className={styles.desk} x="36" y="372" width="528" height="15" rx="7.500" />
      <rect className={styles.laptop} x="242" y="310" width="116" height="63" rx="9" />
      <circle className={styles.logo} cx="300" cy="341" r="7" />
      <rect className={styles.laptopFoot} x="230" y="368" width="140" height="6" rx="3" />
      <path className={styles.sheet} d="M96 372L108 358H180L176 372Z" />
      <path className={styles.sheetLine} d="M114 365H164" />
      <path className={styles.cupHandle} d="M446 349H452A7 7 0 0 1 452 363H446" />
      <path className={styles.cup} d="M420 342H447V364A8 8 0 0 1 439 372H428A8 8 0 0 1 420 364Z" />
    </svg>
  )
}
