import { Lock, Puzzle, Star, TicketPercent, Zap } from 'lucide-react'
import type { ReactNode } from 'react'
import { Portrait } from '@/shared/components/ui/People'
import styles from './drawings.module.css'

/**
 * One part of the shop admin. It gets a frame while its point in the text is on. A solid part shows its
 * empty box from the beginning, so the admin is never blank.
 */
function Area({ point, x, y, w, h, solid, children }: { point: number; x: number; y: number; w: number; h: number; solid?: boolean; children: ReactNode }) {
  return (
    <g data-point={point}>
      {solid && <rect className={styles.violetSoft} x={x + 4} y={y + 4} width={w - 8} height={h - 8} rx="12" />}
      <g data-build="pop" data-at={point + 0.1} data-span="0.6">
        {children}
      </g>
      <rect className={styles.area} x={x} y={y} width={w} height={h} rx="14" />
    </g>
  )
}

/** The admin of a shop, with one area for each of the eight points and in their order. */
export function AdminScene() {
  return (
    <svg className={styles.drawing} viewBox="0 0 520 480" focusable="false">
      <path className={styles.backdrop} d="M26 230C20 90 130 14 268 18C420 22 510 110 504 246C498 380 400 462 256 460C110 458 32 366 26 230Z" />
      <rect className={styles.paper} x="30" y="40" width="420" height="380" rx="18" />
      <path className={styles.frame} d="M30 86V58A18 18 0 0 1 48 40H432A18 18 0 0 1 450 58V86Z" />
      {[50, 65, 80].map(x => (
        <circle key={x} className={styles.dot} cx={x} cy="63" r="4.500" />
      ))}

      <Area point={0} x={44} y={100} w={184} h={82} solid>
        <rect className={styles.violetSoft} x="48" y="104" width="176" height="74" rx="12" />
        <rect className={styles.violet} x="60" y="118" width="46" height="46" rx="12" />
        <TicketPercent className={styles.iconLight} x="70" y="128" size={26} strokeWidth={2} />
        <rect className={styles.violet} x="118" y="124" width="84" height="10" rx="5" />
        <rect className={styles.violetTint} x="118" y="144" width="62" height="8" rx="4" />
      </Area>
      <Area point={1} x={100} y={46} w={300} h={34}>
        <rect className={styles.white} x="106" y="51" width="288" height="24" rx="12" />
        <Lock className={styles.icon} x="116" y="56" size={14} strokeWidth={2.6} />
        <rect className={styles.violetTint} x="138" y="60" width="150" height="6" rx="3" />
        <circle className={styles.blue} cx="380" cy="63" r="5" />
      </Area>
      <Area point={2} x={44} y={190} w={184} h={76} solid>
        <rect className={styles.blueSoft} x="48" y="194" width="176" height="68" rx="12" />
        {(['maya', 'sam', 'lena', 'noah'] as const).map((who, i) => (
          <Portrait key={who} id={`customer-${who}`} who={who} x={76 + i * 40} y={228} r={17} />
        ))}
      </Area>
      <Area point={3} x={44} y={274} w={184} h={132}>
        {[0, 1, 2, 3].map(i => (
          <g key={i} transform={`translate(${48 + (i % 2) * 91} ${278 + Math.floor(i / 2) * 64})`}>
            <rect className={i % 3 ? styles.blueSoft : styles.violetSoft} width="85" height="58" rx="10" />
            <rect className={i % 3 ? styles.blue : styles.violet} x="10" y="10" width="26" height="26" rx="7" />
            <rect className={i % 3 ? styles.blueTint : styles.violetTint} x="44" y="14" width="32" height="7" rx="3.500" />
            <rect className={i % 3 ? styles.blueTint : styles.violetTint} x="10" y="43" width="50" height="6" rx="3" />
          </g>
        ))}
      </Area>

      <Area point={4} x={236} y={100} w={202} h={166} solid>
        <rect className={styles.light} x="240" y="104" width="194" height="158" rx="12" />
        {[0, 1, 2, 3].map(i => (
          <g key={i} transform={`translate(252 ${116 + i * 36})`}>
            <rect className={styles.white} width="170" height="28" rx="8" />
            <circle className={i === 3 ? styles.violetTint : styles.blue} cx="16" cy="14" r="8" />
            {i < 3 && <path className={styles.tickLine} d="M12.500 14L15 16.500L19.500 11.500" />}
            <rect className={styles.violetTint} x="32" y="10" width={[70, 56, 64, 50][i]} height="7" rx="3.500" />
            <rect className={styles.navy} x="128" y="10" width="30" height="7" rx="3.500" />
          </g>
        ))}
      </Area>
      <Area point={5} x={398} y={236} w={114} h={210}>
        <rect className={styles.frame} x="404" y="242" width="102" height="198" rx="18" />
        <rect className={styles.white} x="411" y="249" width="88" height="184" rx="12" />
        <rect className={styles.violet} x="419" y="259" width="72" height="42" rx="9" />
        <path className={styles.curveLight} d="M427 290L443 278L457 284L483 268" />
        {[0, 1, 2].map(i => (
          <g key={i}>
            <rect className={i % 2 ? styles.blueTint : styles.violetTint} x="419" y={311 + i * 30} width="22" height="22" rx="6" />
            <rect className={styles.violetSoft} x="447" y={315 + i * 30} width="42" height="6" rx="3" />
            <rect className={styles.violetSoft} x="447" y={326 + i * 30} width="28" height="5" rx="2.500" />
          </g>
        ))}
        <rect className={styles.blue} x="419" y="404" width="72" height="20" rx="8" />
      </Area>
      <Area point={6} x={236} y={274} w={154} h={78}>
        <rect className={styles.blueTint} x="262" y="280" width="112" height="58" rx="10" />
        <rect className={styles.violet} x="244" y="288" width="112" height="58" rx="10" />
        <rect className={styles.white} x="254" y="300" width="20" height="14" rx="3" />
        <rect className={styles.violetTint} x="254" y="326" width="60" height="7" rx="3.500" />
        <circle className={styles.white} cx="332" cy="329" r="7" />
        <circle className={styles.blueTint} cx="342" cy="329" r="7" />
      </Area>
      <Area point={7} x={236} y={358} w={154} h={50}>
        {[Puzzle, Zap, Star].map((Icon, i) => (
          <g key={i}>
            <rect className={i === 1 ? styles.blue : styles.violet} x={244 + i * 49} y="363" width="40" height="40" rx="11" />
            <Icon className={styles.iconLight} x={254 + i * 49} y={373} size={20} strokeWidth={2.2} />
          </g>
        ))}
      </Area>
    </svg>
  )
}
