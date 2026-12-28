import { Code, Store } from 'lucide-react'
import { drawingStyles as styles } from '@/shared/components/ui/FlatDrawing'

/** The setup goes from step to step, and at its end the shop is open. */
export function WizardScene() {
  const steps = [104, 160, 216, 272]
  return (
    <svg className={styles.drawing} viewBox="0 0 540 390" focusable="false">
      <path className={styles.backdrop} d="M22 200C18 84 128 18 276 22C430 26 524 104 516 212C508 318 410 372 268 370C116 368 28 308 22 200Z" />
      <rect className={styles.paper} x="46" y="44" width="250" height="290" rx="18" />
      <rect className={styles.navy} x="70" y="66" width="120" height="11" rx="5.500" />
      <path className={styles.track} d="M86 104V272" />
      <path className={styles.curve} d="M86 104V272" pathLength={1} data-build="draw" data-at="0.06" data-span="0.6" />
      {steps.map((y, i) => (
        <g key={y}>
          <g data-build="pop" data-at={0.04 + i * 0.2} data-span="0.1">
            <circle className={i % 2 ? styles.blue : styles.violet} cx="86" cy={y} r="16" />
            <path className={styles.tickLine} d={`M79 ${y}L84 ${y + 5}L93 ${y - 5}`} />
          </g>
          <rect className={styles.violetTint} x="116" y={y - 11} width={[130, 104, 140, 92][i]} height="9" rx="4.500" />
          <rect className={styles.violetSoft} x="116" y={y + 5} width={[92, 120, 76, 110][i]} height="7" rx="3.500" />
        </g>
      ))}
      <rect className={styles.violet} x="190" y="302" width="86" height="20" rx="9" />

      <rect className={styles.frame} x="322" y="58" width="176" height="104" rx="16" />
      <Code className={styles.iconLight} x="340" y="74" size={24} strokeWidth={2.2} />
      {[
        [340, 112, 60, styles.blueTint],
        [408, 112, 44, styles.violetTint],
        [356, 130, 82, styles.violetTint],
        [446, 130, 30, styles.blueTint],
      ].map(([x, y, w, colour], i) => (
        <rect key={i} className={colour as string} x={x} y={y} width={w} height="8" rx="4" data-build="fill" data-at={0.1 + i * 0.1} data-span="0.14" />
      ))}

      <path className={styles.curve} d="M296 250H338" pathLength={1} data-build="draw" data-at="0.66" data-span="0.1" />
      <g data-build="pop" data-at="0.74" data-span="0.2">
        <rect className={styles.paper} x="338" y="186" width="160" height="136" rx="18" />
        <rect className={styles.violet} x="382" y="204" width="72" height="72" rx="20" />
        <Store className={styles.iconLight} x="398" y="220" size={40} strokeWidth={1.8} />
        <rect className={styles.navy} x="374" y="292" width="88" height="10" rx="5" />
      </g>
      <g transform="translate(494 190)">
        <g data-build="pop" data-at="0.9" data-span="0.1">
          <circle r="18" className={styles.mark} />
          <path className={styles.markTick} d="M-7.500 0L-2 6L8 -5.500" />
        </g>
      </g>
    </svg>
  )
}
