import { Image as Picture, List, Plus, Quote, Type } from 'lucide-react'
import { people, Person } from '@/shared/components/ui/People'
import { drawingStyles as styles } from '@/shared/components/ui/FlatDrawing'

/** A designer puts a page together from blocks in the editor. */
export function WordPressScene() {
  return (
    <svg className={styles.drawing} viewBox="0 0 560 470" focusable="false">
      <path className={styles.backdrop} d="M60 210C60 90 170 30 300 34C440 38 532 120 526 250C520 372 440 440 290 440C140 440 60 350 60 210Z" />
      <rect className={styles.paper} x="40" y="34" width="420" height="300" rx="16" />
      <path className={styles.frame} d="M40 62V50A16 16 0 0 1 56 34H444A16 16 0 0 1 460 50V62Z" />
      {[58, 72, 86].map(x => (
        <circle key={x} className={styles.dot} cx={x} cy="48" r="4" />
      ))}
      <rect className={styles.blue} x="386" y="40" width="62" height="16" rx="8" data-build="fill" data-at="0.86" data-span="0.12" />

      <rect className={styles.light} x="41" y="62" width="76" height="271" />
      <rect className={styles.violet} x="60" y="76" width="38" height="30" rx="9" />
      <Plus className={styles.iconLight} x="70" y="82" size={18} strokeWidth={2.6} />
      {[Type, Picture, List, Quote].map((Icon, i) => (
        <g key={i} data-build="pop" data-at={0.02 + i * 0.05} data-span="0.1">
          <rect className={styles.paper} x="60" y={120 + i * 50} width="38" height="38" rx="10" />
          <Icon className={styles.icon} x="69" y={129 + i * 50} size={20} strokeWidth={2} />
        </g>
      ))}

      <g data-build="move" data-x="-120" data-at="0.14" data-span="0.18">
        <rect className={styles.frame} x="140" y="82" width="200" height="18" rx="6" />
        <rect className={styles.violetTint} x="140" y="110" width="270" height="8" rx="4" />
        <rect className={styles.violetTint} x="140" y="126" width="230" height="8" rx="4" />
      </g>
      <g data-build="pop" data-at="0.34" data-span="0.18">
        <rect className={styles.blueSoft} x="140" y="148" width="180" height="104" rx="12" />
        <circle className={styles.blueTint} cx="172" cy="176" r="12" />
        <path className={styles.blue} d="M148 252L206 194L240 226L262 206L312 252Z" />
      </g>
      <g data-build="pop" data-at="0.5" data-span="0.16">
        <rect className={styles.violetSoft} x="332" y="148" width="106" height="104" rx="12" />
        <rect className={styles.violet} x="346" y="164" width="60" height="10" rx="5" />
        <rect className={styles.violetTint} x="346" y="184" width="78" height="7" rx="3.500" />
        <rect className={styles.violetTint} x="346" y="199" width="66" height="7" rx="3.500" />
        <rect className={styles.violet} x="346" y="220" width="50" height="18" rx="7" />
      </g>
      {[0, 1, 2].map(i => (
        <g key={i} data-build="pop" data-at={0.64 + i * 0.07} data-span="0.12">
          <rect className={i === 1 ? styles.blueSoft : styles.light} x={140 + i * 102} y="264" width="94" height="54" rx="10" />
        </g>
      ))}

      <ellipse className={styles.shadow} cx="300" cy="452" rx="230" ry="12" />
      <g transform="translate(400 262) scale(1.12)">
        <Person look={people.lena} />
        <path className={styles.sleeve} d="M-52 98C-72 120 -84 118 -98 112" stroke={people.lena.fold} />
        <path d="M-104 100C-113 99 -121 104 -122 110C-121 117 -110 121 -101 120Z" fill={people.lena.face} />
      </g>
      <path className={styles.desk} d="M96 386H512A8 8 0 0 1 520 394V404H88V394A8 8 0 0 1 96 386Z" />
      <path className={styles.deskEdge} d="M108 404H126V452H108ZM482 404H500V452H482Z" />
      <path className={styles.frame} d="M184 386L196 330A8 8 0 0 1 204 324H300A8 8 0 0 1 308 332L302 386Z" transform="translate(-20 0)" />
      <rect className={styles.violetTint} x="150" y="380" width="140" height="8" rx="4" />
      <circle className={styles.violetTint} cx="233" cy="355" r="8" />
    </svg>
  )
}
