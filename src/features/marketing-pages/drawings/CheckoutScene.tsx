import { CreditCard, ShoppingCart } from 'lucide-react'
import styles from './drawings.module.css'

/** The same shop on a computer and a phone, with one step to pay. */
export function CheckoutScene() {
  return (
    <svg className={styles.drawing} viewBox="0 0 360 290" focusable="false">
      <path className={styles.backdrop} d="M14 150C10 62 88 14 186 16C290 18 350 74 346 158C342 236 276 274 178 272C78 270 18 230 14 150Z" />
      <path className={styles.frame} d="M150 214H206L214 250H142ZM118 248H238A5 5 0 0 1 238 258H118A5 5 0 0 1 118 248Z" />
      <rect className={styles.frame} x="40" y="38" width="276" height="182" rx="14" />
      <rect className={styles.white} x="49" y="47" width="258" height="164" rx="7" />
      <rect className={styles.violetSoft} x="60" y="58" width="236" height="22" rx="7" />
      <ShoppingCart className={styles.icon} x="272" y="61" size={16} strokeWidth={2.2} />
      {[0, 1, 2, 3, 4, 5].map(i => (
        <g key={i} data-build="pop" data-at={0.04 + i * 0.07} data-span="0.14">
          <rect className={i % 2 ? styles.blueSoft : styles.violetSoft} x={60 + (i % 3) * 58} y={90 + Math.floor(i / 3) * 58} width="50" height="50" rx="9" />
          <rect className={i % 2 ? styles.blue : styles.violet} x={75 + (i % 3) * 58} y={101 + Math.floor(i / 3) * 58} width="20" height="20" rx="6" />
        </g>
      ))}
      <g data-build="move" data-x="40" data-at="0.42" data-span="0.2">
        <rect className={styles.frame} x="236" y="92" width="92" height="172" rx="17" />
        <rect className={styles.white} x="243" y="99" width="78" height="158" rx="11" />
        <rect className={styles.violet} x="252" y="110" width="60" height="38" rx="8" />
        <CreditCard className={styles.iconLight} x="270" y="117" size={24} strokeWidth={2} />
        <rect className={styles.violetTint} x="252" y="160" width="60" height="7" rx="3.500" />
        <rect className={styles.violetTint} x="252" y="175" width="42" height="7" rx="3.500" />
        <rect className={styles.violetSoft} x="252" y="222" width="60" height="22" rx="8" />
        <rect className={styles.blue} x="252" y="222" width="60" height="22" rx="8" data-build="fill" data-at="0.64" data-span="0.2" />
      </g>
      <g transform="translate(322 98)">
        <g data-build="pop" data-at="0.84" data-span="0.14">
          <circle r="17" className={styles.mark} />
          <path className={styles.markTick} d="M-7 0L-2 5.500L7.500 -5" />
        </g>
      </g>
    </svg>
  )
}
