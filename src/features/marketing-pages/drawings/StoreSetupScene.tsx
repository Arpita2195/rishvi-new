import { MousePointer2 } from 'lucide-react'
import { people, Person } from '@/shared/components/ui/People'
import { drawingStyles as styles } from '@/shared/components/ui/FlatDrawing'

/** The shop page takes on the colours and the logo of the brand, while the owner looks on. */
export function StoreSetupScene() {
  return (
    <svg className={styles.drawing} viewBox="0 0 560 430" focusable="false">
      <path className={styles.backdrop} d="M34 220C28 92 140 22 290 26C446 30 534 118 526 236C518 352 420 408 276 406C124 404 40 340 34 220Z" />
      <rect className={styles.paper} x="150" y="40" width="370" height="286" rx="16" />
      <path className={styles.frame} d="M150 68V56A16 16 0 0 1 166 40H504A16 16 0 0 1 520 56V68Z" />
      {[168, 182, 196].map(x => (
        <circle key={x} className={styles.dot} cx={x} cy="54" r="4" />
      ))}
      <circle className={styles.violet} cx="182" cy="90" r="11" data-build="pop" data-at="0.2" data-span="0.14" />
      <path className={styles.tickLine} d="M177 90L181 94L188 86" data-build="pop" data-at="0.2" data-span="0.14" />
      {[400, 436, 472].map(x => (
        <rect key={x} className={styles.violetTint} x={x} y="86" width="26" height="7" rx="3.500" />
      ))}
      <rect className={styles.light} x="168" y="112" width="334" height="96" rx="12" />
      <rect className={styles.violet} x="168" y="112" width="334" height="96" rx="12" data-build="fill" data-at="0.3" data-span="0.26" />
      <rect className={styles.white} x="188" y="134" width="124" height="12" rx="6" />
      <rect className={styles.violetTint} x="188" y="156" width="92" height="8" rx="4" />
      <rect className={styles.blueTint} x="188" y="176" width="64" height="18" rx="8" />
      <path className={styles.blueTint} d="M392 140H444L450 194H386Z" data-build="pop" data-at="0.46" data-span="0.16" />
      <path className={styles.bagHandle} d="M404 146V138A14 14 0 0 1 432 138V146" data-build="pop" data-at="0.46" data-span="0.16" />
      {[0, 1, 2].map(i => (
        <g key={i} data-build="pop" data-at={0.58 + i * 0.09} data-span="0.14">
          <rect className={i === 1 ? styles.blueSoft : styles.violetSoft} x={168 + i * 114} y="222" width="106" height="66" rx="10" />
          <rect className={i === 1 ? styles.blue : styles.violet} x={204 + i * 114} y="234" width="34" height="34" rx="9" />
          <rect className={styles.navy} x={180 + i * 114} y="298" width="50" height="7" rx="3.500" />
          <rect className={i === 1 ? styles.blue : styles.violet} x={246 + i * 114} y="298" width="24" height="7" rx="3.500" />
        </g>
      ))}

      <g>
        <rect className={styles.paper} x="30" y="70" width="104" height="150" rx="16" />
        <rect className={styles.navy} x="46" y="88" width="52" height="8" rx="4" />
        {[styles.violet, styles.blue, styles.violetTint, styles.blueTint].map((colour, i) => (
          <circle key={i} className={colour} cx={62 + (i % 2) * 40} cy={124 + Math.floor(i / 2) * 40} r="15" data-build="pop" data-at={0.02 + i * 0.05} data-span="0.12" />
        ))}
        <rect className={styles.violetSoft} x="46" y="192" width="72" height="12" rx="6" />
      </g>
      <g data-build="move" data-x="-250" data-y="-10" data-at="0.22" data-span="0.34">
        <MousePointer2 className={styles.pointer} x="332" y="176" size={34} strokeWidth={1.8} />
      </g>

      <ellipse className={styles.shadow} cx="190" cy="412" rx="170" ry="10" />
      <g transform="translate(108 290) scale(1.02)">
        <Person look={people.maya} />
      </g>
      <path className={styles.desk} d="M24 396H292A7 7 0 0 1 299 403V410H17V403A7 7 0 0 1 24 396Z" />
      <path className={styles.frame} d="M192 396L200 352A7 7 0 0 1 207 346H275A7 7 0 0 1 282 353L276 396Z" />
    </svg>
  )
}
